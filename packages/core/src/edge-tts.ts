/**
 * @html-video/core — Edge-TTS audio provider via 9router / OpenAI-compatible speech endpoint.
 *
 * Exposes Vietnamese and multilingual speech synthesis via 9router (`http://192.168.68.18:20128/v1/audio/speech`).
 */

import { HtmlVideoError } from './errors.js';

export const EDGE_TTS_DEFAULT_BASE_URL = 'http://192.168.68.18:20128/v1';
const REQUEST_TIMEOUT_MS = 60_000;

export interface EdgeTtsCredentials {
  apiKey: string;
  baseUrl: string;
}

export interface EdgeTtsVoice {
  id: string;
  name: string;
  gender: 'female' | 'male';
  lang: string;
  label: string;
}

export const EDGE_TTS_VOICES: EdgeTtsVoice[] = [
  {
    id: 'vi-VN-HoaiMyNeural',
    name: 'Hoài My',
    gender: 'female',
    lang: 'vi-VN',
    label: 'Nữ · Hoài My (Truyền cảm)',
  },
  {
    id: 'vi-VN-NamMinhNeural',
    name: 'Nam Minh',
    gender: 'male',
    lang: 'vi-VN',
    label: 'Nam · Nam Minh (Trầm ấm, Chuyên nghiệp)',
  },
  {
    id: 'en-US-JennyNeural',
    name: 'Jenny',
    gender: 'female',
    lang: 'en-US',
    label: 'English (US) · Jenny (Female)',
  },
  {
    id: 'en-US-GuyNeural',
    name: 'Guy',
    gender: 'male',
    lang: 'en-US',
    label: 'English (US) · Guy (Male)',
  },
];

export interface AudioResult {
  bytes: Buffer;
  ext: '.mp3';
  providerNote: string;
  durationSec?: number;
}

/**
 * Resolve Edge-TTS credentials from the environment.
 * Priority:
 *   Key:  EDGE_TTS_API_KEY -> ANTHROPIC_API_KEY -> OPENAI_API_KEY
 *   Base: EDGE_TTS_BASE_URL -> ANTHROPIC_BASE_URL -> EDGE_TTS_DEFAULT_BASE_URL
 */
export function resolveEdgeTtsCredentials(
  env: NodeJS.ProcessEnv = process.env,
): EdgeTtsCredentials {
  const apiKey = (
    env.EDGE_TTS_API_KEY ||
    env.ANTHROPIC_API_KEY ||
    env.OPENAI_API_KEY ||
    ''
  ).trim();

  let baseUrl = (
    env.EDGE_TTS_BASE_URL ||
    env.ANTHROPIC_BASE_URL ||
    EDGE_TTS_DEFAULT_BASE_URL
  ).trim().replace(/\/+$/, '');

  // Normalize /v1 suffix if missing
  if (!baseUrl.endsWith('/v1') && !baseUrl.includes('/v1/')) {
    baseUrl = `${baseUrl}/v1`;
  }

  return { apiKey, baseUrl };
}

/**
 * Synthesize spoken narration using Edge-TTS through 9router.
 */
export async function generateEdgeTts(opts: {
  text: string;
  voiceId?: string;
  speed?: number;
  creds?: EdgeTtsCredentials;
  signal?: AbortSignal;
}): Promise<AudioResult> {
  const text = (opts.text || '').trim();
  if (!text) {
    throw new HtmlVideoError('invalid-input', 'Nội dung đọc thuyết minh bị trống');
  }

  const voiceId = (opts.voiceId || '').trim() || 'vi-VN-HoaiMyNeural';
  const creds = opts.creds ?? resolveEdgeTtsCredentials();
  const speed = opts.speed ?? 1.0;

  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const effectiveSignal = opts.signal
    ? (AbortSignal.any ? AbortSignal.any([opts.signal, timeoutSignal]) : opts.signal)
    : timeoutSignal;

  const endpoint = `${creds.baseUrl}/audio/speech`;
  const headers: Record<string, string> = {
    'content-type': 'application/json',
  };
  if (creds.apiKey) {
    headers['authorization'] = `Bearer ${creds.apiKey}`;
  }

  const body = {
    model: `edge-tts/${voiceId}`,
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
        ? `Edge-TTS yêu cầu quá thời gian chờ (${Math.round(REQUEST_TIMEOUT_MS / 1000)}s) tại ${endpoint}`
        : `Lỗi kết nối Edge-TTS (${endpoint}): ${msg}`,
      true,
    );
  }

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new HtmlVideoError(
      'render-failed',
      `Edge-TTS ${resp.status}: ${errText.slice(0, 300)}`,
      resp.status >= 500,
    );
  }

  const arrayBuf = await resp.arrayBuffer();
  const bytes = Buffer.from(arrayBuf);
  if (bytes.length === 0) {
    throw new HtmlVideoError('render-failed', 'Edge-TTS trả về file âm thanh 0 bytes');
  }

  // Estimate duration: MP3 from edge-tts is typically ~64-128kbps (avg ~8KB/s to 12KB/s)
  // or ~3-4 words per second in Vietnamese.
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const estimatedSec = Math.max(1, Math.round((wordCount / 3.2) * 10) / 10);

  return {
    bytes,
    ext: '.mp3',
    providerNote: `edge-tts/${voiceId} · ${estimatedSec}s · ${bytes.length} bytes`,
    durationSec: estimatedSec,
  };
}
