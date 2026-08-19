/**
 * @html-video/core — Viettel AI Text-To-Speech adapter.
 * Official API: https://viettelai.vn/tts/speech_synthesis
 * Supports high-quality Vietnamese voices across North, Central, and South regions.
 */

import { HtmlVideoError } from './errors.js';
import type { AudioResult } from './edge-tts.js';

export const VIETTEL_TTS_DEFAULT_URL = 'https://viettelai.vn/tts/speech_synthesis';
const REQUEST_TIMEOUT_MS = 60_000;

export interface ViettelTtsCredentials {
  token: string;
  baseUrl?: string;
  voice?: string;
  speed?: number;
  withoutFilter?: boolean;
}

export interface ViettelVoice {
  id: string;
  name: string;
  region: 'Bắc' | 'Nam' | 'Trung';
  gender: 'Nữ' | 'Nam';
  label: string;
}

export const VIETTEL_TTS_VOICES: ViettelVoice[] = [
  { id: 'hn-quynhanh', name: 'Quỳnh Anh', region: 'Bắc', gender: 'Nữ', label: 'Nữ Miền Bắc · Quỳnh Anh (Chuẩn truyền cảm)' },
  { id: 'hn-thanhtung', name: 'Thanh Tùng', region: 'Bắc', gender: 'Nam', label: 'Nam Miền Bắc · Thanh Tùng (Trầm ấm, Tự nhiên)' },
  { id: 'hcm-diemmy', name: 'Diễm My', region: 'Nam', gender: 'Nữ', label: 'Nữ Miền Nam · Diễm My (Truyền hình, Ngọt ngào)' },
  { id: 'hcm-minhhoang', name: 'Minh Hoàng', region: 'Nam', gender: 'Nam', label: 'Nam Miền Nam · Minh Hoàng (Thanh niên, Năng động)' },
  { id: 'hue-maingoc', name: 'Mai Ngọc', region: 'Trung', gender: 'Nữ', label: 'Nữ Miền Trung · Mai Ngọc (Nhẹ nhàng, Huế)' },
  { id: 'hn-phuongtrang', name: 'Phương Trang', region: 'Bắc', gender: 'Nữ', label: 'Nữ Miền Bắc · Phương Trang (Sắc sảo, Thời sự)' },
  { id: 'hn-tienquan', name: 'Tiến Quân', region: 'Bắc', gender: 'Nam', label: 'Nam Miền Bắc · Tiến Quân (Mạnh mẽ, Trịnh trọng)' },
  { id: 'hcm-thaochi', name: 'Thảo Chi', region: 'Nam', gender: 'Nữ', label: 'Nữ Miền Nam · Thảo Chi (Tươi vui, Trẻ trung)' },
];

export function resolveViettelTtsCredentials(
  env: NodeJS.ProcessEnv = process.env,
): ViettelTtsCredentials {
  const token = (
    env.VIETTEL_AI_TOKEN ||
    env.VIETTEL_TTS_TOKEN ||
    env.VIETTEL_TOKEN ||
    ''
  ).trim();

  const baseUrl = (env.VIETTEL_TTS_URL || VIETTEL_TTS_DEFAULT_URL).trim();
  const voice = (env.VIETTEL_TTS_VOICE || 'hn-quynhanh').trim();
  const speed = env.VIETTEL_TTS_SPEED ? Number(env.VIETTEL_TTS_SPEED) : 1.0;
  const withoutFilter = env.VIETTEL_WITHOUT_FILTER === 'true';

  return { token, baseUrl, voice, speed, withoutFilter };
}

export async function generateViettelTts(opts: {
  text: string;
  voiceId?: string;
  speed?: number;
  withoutFilter?: boolean;
  creds?: ViettelTtsCredentials;
  signal?: AbortSignal;
}): Promise<AudioResult> {
  const text = (opts.text || '').trim();
  if (!text) {
    throw new HtmlVideoError('invalid-input', 'Nội dung đọc thuyết minh bị trống');
  }

  const creds = opts.creds ?? resolveViettelTtsCredentials();
  if (!creds.token) {
    throw new HtmlVideoError('render-failed', 'Chưa cấu hình Token Viettel AI (lấy token tại https://viettelai.vn/dashboard/token)');
  }

  const voiceId = (opts.voiceId || creds.voice || '').trim() || 'hn-quynhanh';
  const speed = opts.speed ?? creds.speed ?? 1.0;
  const withoutFilter = opts.withoutFilter ?? creds.withoutFilter ?? false;
  const url = (creds.baseUrl || VIETTEL_TTS_DEFAULT_URL).trim();

  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const effectiveSignal = opts.signal
    ? (AbortSignal.any ? AbortSignal.any([opts.signal, timeoutSignal]) : opts.signal)
    : timeoutSignal;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'accept': '*/*',
  };

  const body = {
    text,
    voice: voiceId,
    speed,
    tts_return_option: 3, // 3 = mp3 format
    token: creds.token,
    without_filter: withoutFilter,
  };

  let resp: Response;
  try {
    resp = await fetch(url, {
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
        ? `Viettel AI TTS yêu cầu quá thời gian chờ (${Math.round(REQUEST_TIMEOUT_MS / 1000)}s) tại ${url}`
        : `Lỗi kết nối Viettel AI TTS (${url}): ${msg}`,
      true,
    );
  }

  const contentType = resp.headers.get('content-type') || '';
  if (!resp.ok || contentType.includes('application/json')) {
    let errDetail = `HTTP ${resp.status}`;
    try {
      const errJson = (await resp.json()) as { code?: number; vi_message?: string; en_message?: string; message?: string };
      errDetail = errJson.vi_message || errJson.en_message || errJson.message || errDetail;
    } catch {
      const errText = await resp.text().catch(() => '');
      if (errText) errDetail = errText.slice(0, 300);
    }
    throw new HtmlVideoError(
      'render-failed',
      `Viettel AI TTS (${resp.status}): ${errDetail}`,
      resp.status >= 500,
    );
  }

  const arrayBuf = await resp.arrayBuffer();
  const bytes = Buffer.from(arrayBuf);
  if (bytes.length === 0) {
    throw new HtmlVideoError('render-failed', 'Viettel AI TTS trả về file âm thanh 0 bytes');
  }

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const estimatedSec = Math.max(1, Math.round((wordCount / (3.2 * speed)) * 10) / 10);

  return {
    bytes,
    ext: '.mp3',
    providerNote: `viettel-ai/${voiceId} · ${estimatedSec}s · ${bytes.length} bytes`,
    durationSec: estimatedSec,
  };
}
