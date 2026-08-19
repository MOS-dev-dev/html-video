/**
 * @html-video/core — ElevenLabs Text-To-Speech adapter.
 */

import { HtmlVideoError } from './errors.js';
import type { AudioResult } from './edge-tts.js';

export interface ElevenLabsCredentials {
  apiKey: string;
  baseUrl?: string;
  modelId?: string;
}

export const ELEVENLABS_DEFAULT_BASE_URL = 'https://api.elevenlabs.io/v1';
export const ELEVENLABS_DEFAULT_MODEL = 'eleven_multilingual_v2';
const REQUEST_TIMEOUT_MS = 60_000;

export interface ElevenLabsVoice {
  id: string;
  name: string;
  label: string;
}

export const ELEVENLABS_DEFAULT_VOICES: ElevenLabsVoice[] = [
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', label: 'Rachel (Nữ · Điềm đạm, Tự nhiên)' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi', label: 'Domi (Nữ · Mạnh mẽ, Rõ ràng)' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella', label: 'Bella (Nữ · Biểu cảm, Thuyết phục)' },
  { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni', label: 'Antoni (Nam · Trầm, Kể chuyện)' },
  { id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold', label: 'Arnold (Nam · Đanh thép, Tự tin)' },
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam', label: 'Adam (Nam · Tự nhiên, Chuyên nghiệp)' },
];

export function resolveElevenLabsCredentials(
  env: NodeJS.ProcessEnv = process.env,
): ElevenLabsCredentials {
  const apiKey = (env.ELEVENLABS_API_KEY || env.XI_API_KEY || '').trim();
  const baseUrl = (env.ELEVENLABS_BASE_URL || ELEVENLABS_DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
  const modelId = (env.ELEVENLABS_MODEL_ID || ELEVENLABS_DEFAULT_MODEL).trim();
  return { apiKey, baseUrl, modelId };
}

export async function generateElevenLabsTts(opts: {
  text: string;
  voiceId?: string;
  modelId?: string;
  creds?: ElevenLabsCredentials;
  signal?: AbortSignal;
}): Promise<AudioResult> {
  const text = (opts.text || '').trim();
  if (!text) {
    throw new HtmlVideoError('invalid-input', 'Nội dung đọc thuyết minh bị trống');
  }

  const creds = opts.creds ?? resolveElevenLabsCredentials();
  if (!creds.apiKey) {
    throw new HtmlVideoError('render-failed', 'Chưa cấu hình ElevenLabs API Key');
  }

  const voiceId = (opts.voiceId || '').trim() || 'pNInz6obpgDQGcFmaJgB';
  const modelId = opts.modelId || creds.modelId || ELEVENLABS_DEFAULT_MODEL;
  const baseUrl = (creds.baseUrl || ELEVENLABS_DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
  const endpoint = `${baseUrl}/text-to-speech/${voiceId}`;

  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const effectiveSignal = opts.signal
    ? (AbortSignal.any ? AbortSignal.any([opts.signal, timeoutSignal]) : opts.signal)
    : timeoutSignal;

  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'xi-api-key': creds.apiKey,
  };

  const body = {
    text,
    model_id: modelId,
    voice_settings: {
      stability: 0.5,
      similarity_boost: 0.75,
    },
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
        ? `ElevenLabs TTS yêu cầu quá thời gian chờ (${Math.round(REQUEST_TIMEOUT_MS / 1000)}s) tại ${endpoint}`
        : `Lỗi kết nối ElevenLabs TTS (${endpoint}): ${msg}`,
      true,
    );
  }

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new HtmlVideoError(
      'render-failed',
      `ElevenLabs TTS ${resp.status}: ${errText.slice(0, 300)}`,
      resp.status >= 500,
    );
  }

  const arrayBuf = await resp.arrayBuffer();
  const bytes = Buffer.from(arrayBuf);
  if (bytes.length === 0) {
    throw new HtmlVideoError('render-failed', 'ElevenLabs TTS trả về file âm thanh 0 bytes');
  }

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const estimatedSec = Math.max(1, Math.round((wordCount / 3.2) * 10) / 10);

  return {
    bytes,
    ext: '.mp3',
    providerNote: `elevenlabs/${modelId}/${voiceId} · ${estimatedSec}s · ${bytes.length} bytes`,
    durationSec: estimatedSec,
  };
}
