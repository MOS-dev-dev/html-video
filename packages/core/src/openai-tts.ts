/**
 * @html-video/core — OpenAI-compatible Text-To-Speech adapter.
 * Supports official OpenAI (https://api.openai.com/v1) and any OpenAI-compatible
 * proxy/gateway (OneAPI, NewAPI, Groq, Deepgram, Kokoro, local endpoints, etc).
 */

import { HtmlVideoError } from './errors.js';
import type { AudioResult } from './edge-tts.js';

export interface OpenAiTtsCredentials {
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

export const OPENAI_TTS_DEFAULT_BASE_URL = 'https://api.openai.com/v1';
export const OPENAI_TTS_DEFAULT_MODEL = 'tts-1';
const REQUEST_TIMEOUT_MS = 60_000;

export interface OpenAiVoice {
  id: string;
  name: string;
  gender: 'female' | 'male' | 'neutral';
  label: string;
}

export const OPENAI_TTS_VOICES: OpenAiVoice[] = [
  { id: 'alloy', name: 'Alloy', gender: 'neutral', label: 'Alloy (Cân bằng, Đa dụng)' },
  { id: 'echo', name: 'Echo', gender: 'male', label: 'Echo (Nam, Trầm ấm)' },
  { id: 'fable', name: 'Fable', gender: 'neutral', label: 'Fable (Kể chuyện, Biểu cảm)' },
  { id: 'onyx', name: 'Onyx', gender: 'male', label: 'Onyx (Nam, Quyết đoán, Chuyên nghiệp)' },
  { id: 'nova', name: 'Nova', gender: 'female', label: 'Nova (Nữ, Tươi sáng, Truyền cảm)' },
  { id: 'shimmer', name: 'Shimmer', gender: 'female', label: 'Shimmer (Nữ, Êm dịu, Trong trẻo)' },
];

export function resolveOpenAiTtsCredentials(
  env: NodeJS.ProcessEnv = process.env,
): OpenAiTtsCredentials {
  const apiKey = (env.OPENAI_API_KEY || env.OPENAI_TTS_API_KEY || '').trim();
  let baseUrl = (env.OPENAI_BASE_URL || env.OPENAI_TTS_BASE_URL || OPENAI_TTS_DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
  if (!baseUrl.endsWith('/v1') && !baseUrl.includes('/v1/')) {
    baseUrl = `${baseUrl}/v1`;
  }
  const model = (env.OPENAI_TTS_MODEL || OPENAI_TTS_DEFAULT_MODEL).trim();
  return { apiKey, baseUrl, model };
}

export async function generateOpenAiTts(opts: {
  text: string;
  voiceId?: string;
  model?: string;
  speed?: number;
  creds?: OpenAiTtsCredentials;
  signal?: AbortSignal;
}): Promise<AudioResult> {
  const text = (opts.text || '').trim();
  if (!text) {
    throw new HtmlVideoError('invalid-input', 'Nội dung đọc thuyết minh bị trống');
  }

  const creds = opts.creds ?? resolveOpenAiTtsCredentials();
  if (!creds.apiKey) {
    throw new HtmlVideoError('render-failed', 'Chưa cấu hình OpenAI API Key');
  }

  const voiceId = (opts.voiceId || '').trim() || 'nova';
  const model = opts.model || creds.model || OPENAI_TTS_DEFAULT_MODEL;
  const baseUrl = (creds.baseUrl || OPENAI_TTS_DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
  const endpoint = `${baseUrl}/audio/speech`;
  const speed = opts.speed ?? 1.0;

  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const effectiveSignal = opts.signal
    ? (AbortSignal.any ? AbortSignal.any([opts.signal, timeoutSignal]) : opts.signal)
    : timeoutSignal;

  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'authorization': `Bearer ${creds.apiKey}`,
  };

  const body = {
    model,
    input: text,
    voice: voiceId,
    speed,
    response_format: 'mp3',
  };

  let resp: Response;
  try {
    resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: effectiveSignal,
    });
  } catch (err) {
    const isTimeout = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    const msg = err instanceof Error ? err.message : String(err);
    throw new HtmlVideoError(
      'render-failed',
      isTimeout
        ? `OpenAI TTS yêu cầu quá thời gian chờ (${Math.round(REQUEST_TIMEOUT_MS / 1000)}s) tại ${endpoint}`
        : `Lỗi kết nối OpenAI TTS (${endpoint}): ${msg}`,
      true,
    );
  }

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new HtmlVideoError(
      'render-failed',
      `OpenAI TTS ${resp.status}: ${errText.slice(0, 300)}`,
      resp.status >= 500,
    );
  }

  const arrayBuf = await resp.arrayBuffer();
  const bytes = Buffer.from(arrayBuf);
  if (bytes.length === 0) {
    throw new HtmlVideoError('render-failed', 'OpenAI TTS trả về file âm thanh 0 bytes');
  }

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const estimatedSec = Math.max(1, Math.round((wordCount / 3.2) * 10) / 10);

  return {
    bytes,
    ext: '.mp3',
    providerNote: `openai/${model}/${voiceId} · ${estimatedSec}s · ${bytes.length} bytes`,
    durationSec: estimatedSec,
  };
}
