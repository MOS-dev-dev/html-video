/**
 * Studio media-provider config — persists API credentials entered through the
 * Settings UI to `.html-video/media-config.json` under the project root, so
 * users don't have to set environment variables by hand.
 *
 * Supports both Edge-TTS (via 9router) and MiniMax.
 */

import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  resolveMinimaxCredentials,
  type MinimaxCredentials,
  resolveEdgeTtsCredentials,
  type EdgeTtsCredentials,
  resolveViettelTtsCredentials,
  type ViettelTtsCredentials,
  resolveOpenAiTtsCredentials,
  type OpenAiTtsCredentials,
  resolveElevenLabsCredentials,
  type ElevenLabsCredentials,
} from '@html-video/core';

export type AudioProviderId = 'edgeTts' | 'viettelTts' | 'openaiTts' | 'elevenlabsTts' | 'minimax';

interface MediaConfig {
  activeProvider?: AudioProviderId;
  edgeTts?: { apiKey?: string; baseUrl?: string };
  viettelTts?: { token?: string; baseUrl?: string; voice?: string; speed?: number; withoutFilter?: boolean };
  openaiTts?: { apiKey?: string; baseUrl?: string; model?: string };
  elevenlabsTts?: { apiKey?: string; baseUrl?: string; modelId?: string };
  minimax?: { apiKey?: string; baseUrl?: string };
}

export class MediaConfigStore {
  private readonly path: string;
  private readonly dir: string;

  constructor(projectRoot: string) {
    this.dir = join(projectRoot, '.html-video');
    this.path = join(this.dir, 'media-config.json');
  }

  private read(): MediaConfig {
    if (!existsSync(this.path)) return {};
    try {
      return JSON.parse(readFileSync(this.path, 'utf8')) as MediaConfig;
    } catch {
      return {};
    }
  }

  private write(cfg: MediaConfig): void {
    if (!existsSync(this.dir)) mkdirSync(this.dir, { recursive: true });
    writeFileSync(this.path, JSON.stringify(cfg, null, 2), { mode: 0o600 });
  }

  getActiveProvider(): AudioProviderId {
    const cfg = this.read();
    if (cfg.activeProvider) return cfg.activeProvider;
    // Default to viettelTts if configured, else edgeTts
    if (cfg.viettelTts?.token || process.env.VIETTEL_AI_TOKEN || process.env.VIETTEL_TOKEN) {
      return 'viettelTts';
    }
    return 'edgeTts';
  }

  setActiveProvider(provider: AudioProviderId): void {
    const cfg = this.read();
    cfg.activeProvider = provider;
    this.write(cfg);
  }

  /** Status of Viettel AI TTS configuration */
  getViettelTtsStatus(): {
    configured: boolean;
    source: 'config' | 'env' | 'none';
    maskedKey: string;
    baseUrl: string;
    voice?: string;
    speed?: number;
    withoutFilter?: boolean;
  } {
    const cfg = this.read().viettelTts;
    if (cfg?.token) {
      return {
        configured: true,
        source: 'config',
        maskedKey: mask(cfg.token),
        baseUrl: cfg.baseUrl || 'https://viettelai.vn/tts/speech_synthesis',
        voice: cfg.voice,
        speed: cfg.speed,
        withoutFilter: cfg.withoutFilter,
      };
    }
    const env = resolveViettelTtsCredentials();
    if (env.token) {
      return {
        configured: true,
        source: 'env',
        maskedKey: mask(env.token),
        baseUrl: env.baseUrl || 'https://viettelai.vn/tts/speech_synthesis',
        voice: env.voice,
        speed: env.speed,
        withoutFilter: env.withoutFilter,
      };
    }
    return {
      configured: false,
      source: 'none',
      maskedKey: '',
      baseUrl: 'https://viettelai.vn/tts/speech_synthesis',
    };
  }

  setViettelTts(opts: { token: string; baseUrl?: string; voice?: string; speed?: number; withoutFilter?: boolean }): void {
    const cfg = this.read();
    cfg.viettelTts = {
      token: opts.token.trim(),
      baseUrl: (opts.baseUrl || '').trim() || undefined,
      voice: opts.voice,
      speed: opts.speed,
      withoutFilter: opts.withoutFilter,
    };
    cfg.activeProvider = 'viettelTts';
    this.write(cfg);
  }

  clearViettelTts(): void {
    const cfg = this.read();
    delete cfg.viettelTts;
    this.write(cfg);
  }

  resolveViettelTts(): ViettelTtsCredentials {
    const cfg = this.read().viettelTts;
    if (cfg?.token) {
      return {
        token: cfg.token,
        baseUrl: cfg.baseUrl || 'https://viettelai.vn/tts/speech_synthesis',
        voice: cfg.voice,
        speed: cfg.speed,
        withoutFilter: cfg.withoutFilter,
      };
    }
    return resolveViettelTtsCredentials();
  }

  /** Status of Edge-TTS configuration */
  getEdgeTtsStatus(): { configured: boolean; source: 'config' | 'env' | 'default'; maskedKey: string; baseUrl: string } {
    const cfg = this.read().edgeTts;
    if (cfg?.baseUrl) {
      return {
        configured: true,
        source: 'config',
        maskedKey: cfg.apiKey ? mask(cfg.apiKey) : '9router-auth',
        baseUrl: cfg.baseUrl,
      };
    }
    const env = resolveEdgeTtsCredentials();
    return {
      configured: true,
      source: env.apiKey ? 'env' : 'default',
      maskedKey: env.apiKey ? mask(env.apiKey) : '9router-auth',
      baseUrl: env.baseUrl,
    };
  }

  setEdgeTts(apiKey: string, baseUrl?: string): void {
    const cfg = this.read();
    cfg.edgeTts = {};
    if (apiKey) cfg.edgeTts.apiKey = apiKey.trim();
    if (baseUrl) cfg.edgeTts.baseUrl = baseUrl.trim();
    this.write(cfg);
  }

  clearEdgeTts(): void {
    const cfg = this.read();
    delete cfg.edgeTts;
    this.write(cfg);
  }

  resolveEdgeTts(): EdgeTtsCredentials {
    const cfg = this.read().edgeTts;
    if (cfg?.baseUrl) {
      return {
        apiKey: cfg.apiKey || process.env.ANTHROPIC_API_KEY || process.env.EDGE_TTS_API_KEY || '',
        baseUrl: cfg.baseUrl,
      };
    }
    return resolveEdgeTtsCredentials();
  }

  /** Status of OpenAI TTS configuration */
  getOpenAiTtsStatus(): { configured: boolean; source: 'config' | 'env' | 'none'; maskedKey: string; baseUrl: string; model?: string } {
    const cfg = this.read().openaiTts;
    if (cfg?.apiKey) {
      return {
        configured: true,
        source: 'config',
        maskedKey: mask(cfg.apiKey),
        baseUrl: cfg.baseUrl || 'https://api.openai.com/v1',
        model: cfg.model || 'tts-1',
      };
    }
    const env = resolveOpenAiTtsCredentials();
    if (env.apiKey) {
      return {
        configured: true,
        source: 'env',
        maskedKey: mask(env.apiKey),
        baseUrl: env.baseUrl || 'https://api.openai.com/v1',
        model: env.model || 'tts-1',
      };
    }
    return {
      configured: false,
      source: 'none',
      maskedKey: '',
      baseUrl: 'https://api.openai.com/v1',
      model: 'tts-1',
    };
  }

  setOpenAiTts(apiKey: string, baseUrl?: string, model?: string): void {
    const cfg = this.read();
    cfg.openaiTts = { apiKey: apiKey.trim() };
    if (baseUrl) cfg.openaiTts.baseUrl = baseUrl.trim();
    if (model) cfg.openaiTts.model = model.trim();
    this.write(cfg);
  }

  clearOpenAiTts(): void {
    const cfg = this.read();
    delete cfg.openaiTts;
    this.write(cfg);
  }

  resolveOpenAiTts(): OpenAiTtsCredentials {
    const cfg = this.read().openaiTts;
    if (cfg?.apiKey) {
      return {
        apiKey: cfg.apiKey,
        baseUrl: cfg.baseUrl || 'https://api.openai.com/v1',
        model: cfg.model || 'tts-1',
      };
    }
    return resolveOpenAiTtsCredentials();
  }

  /** Status of ElevenLabs TTS configuration */
  getElevenLabsTtsStatus(): { configured: boolean; source: 'config' | 'env' | 'none'; maskedKey: string; baseUrl: string; modelId?: string } {
    const cfg = this.read().elevenlabsTts;
    if (cfg?.apiKey) {
      return {
        configured: true,
        source: 'config',
        maskedKey: mask(cfg.apiKey),
        baseUrl: cfg.baseUrl || 'https://api.elevenlabs.io/v1',
        modelId: cfg.modelId || 'eleven_multilingual_v2',
      };
    }
    const env = resolveElevenLabsCredentials();
    if (env.apiKey) {
      return {
        configured: true,
        source: 'env',
        maskedKey: mask(env.apiKey),
        baseUrl: env.baseUrl || 'https://api.elevenlabs.io/v1',
        modelId: env.modelId || 'eleven_multilingual_v2',
      };
    }
    return {
      configured: false,
      source: 'none',
      maskedKey: '',
      baseUrl: 'https://api.elevenlabs.io/v1',
      modelId: 'eleven_multilingual_v2',
    };
  }

  setElevenLabsTts(apiKey: string, baseUrl?: string, modelId?: string): void {
    const cfg = this.read();
    cfg.elevenlabsTts = { apiKey: apiKey.trim() };
    if (baseUrl) cfg.elevenlabsTts.baseUrl = baseUrl.trim();
    if (modelId) cfg.elevenlabsTts.modelId = modelId.trim();
    this.write(cfg);
  }

  clearElevenLabsTts(): void {
    const cfg = this.read();
    delete cfg.elevenlabsTts;
    this.write(cfg);
  }

  resolveElevenLabsTts(): ElevenLabsCredentials {
    const cfg = this.read().elevenlabsTts;
    if (cfg?.apiKey) {
      return {
        apiKey: cfg.apiKey,
        baseUrl: cfg.baseUrl || 'https://api.elevenlabs.io/v1',
        modelId: cfg.modelId || 'eleven_multilingual_v2',
      };
    }
    return resolveElevenLabsCredentials();
  }

  /** Status of MiniMax configuration */
  getMinimaxStatus(): { configured: boolean; source: 'config' | 'env' | 'none'; maskedKey: string; baseUrl: string } {
    const cfg = this.read().minimax;
    if (cfg?.apiKey) {
      return { configured: true, source: 'config', maskedKey: mask(cfg.apiKey), baseUrl: cfg.baseUrl ?? '' };
    }
    const env = resolveMinimaxCredentials();
    if (env) {
      return { configured: true, source: 'env', maskedKey: mask(env.apiKey), baseUrl: env.baseUrl };
    }
    return { configured: false, source: 'none', maskedKey: '', baseUrl: '' };
  }

  setMinimax(apiKey: string, baseUrl?: string): void {
    const cfg = this.read();
    cfg.minimax = { apiKey: apiKey.trim() };
    const b = (baseUrl ?? '').trim();
    if (b) cfg.minimax.baseUrl = b;
    this.write(cfg);
  }

  clearMinimax(): void {
    const cfg = this.read();
    delete cfg.minimax;
    this.write(cfg);
  }

  resolveMinimax(): MinimaxCredentials | null {
    const cfg = this.read().minimax;
    if (cfg?.apiKey) {
      const baseUrl = (cfg.baseUrl || '').trim().replace(/\/$/, '') || 'https://api.minimax.io/v1';
      return { apiKey: cfg.apiKey, baseUrl };
    }
    return resolveMinimaxCredentials();
  }

  /** Full status of all audio providers for UI display */
  getAllAudioProvidersStatus() {
    return {
      activeProvider: this.getActiveProvider(),
      providers: {
        viettelTts: this.getViettelTtsStatus(),
        edgeTts: this.getEdgeTtsStatus(),
        openaiTts: this.getOpenAiTtsStatus(),
        elevenlabsTts: this.getElevenLabsTtsStatus(),
        minimax: this.getMinimaxStatus(),
      },
    };
  }
}

function mask(key: string): string {
  if (key.length <= 8) return '••••';
  return `${key.slice(0, 4)}••••${key.slice(-4)}`;
}

