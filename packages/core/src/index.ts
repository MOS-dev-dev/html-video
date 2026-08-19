/**
 * @html-video/core — Public API surface.
 */

export * from './types/index.js';
export { HtmlVideoError } from './errors.js';
export type { ErrorCode } from './errors.js';
export { AssetStore } from './asset-store.js';
export type { AssetStoreOptions } from './asset-store.js';
export { EngineRegistry, TemplateRegistry, ProjectStore } from './registry.js';
export { ProjectOrchestrator } from './project.js';
export type {
  CreateProjectInput,
  ProjectOrchestratorDeps,
} from './project.js';
export {
  resolveMinimaxCredentials,
  generateTts,
  generateMusic,
} from './minimax.js';
export type { MinimaxCredentials, MinimaxAudioResult } from './minimax.js';
export {
  resolveEdgeTtsCredentials,
  generateEdgeTts,
  EDGE_TTS_VOICES,
  EDGE_TTS_DEFAULT_BASE_URL,
} from './edge-tts.js';
export type { EdgeTtsCredentials, EdgeTtsVoice, AudioResult } from './edge-tts.js';
export {
  resolveViettelTtsCredentials,
  generateViettelTts,
  VIETTEL_TTS_VOICES,
  VIETTEL_TTS_DEFAULT_URL,
} from './viettel-tts.js';
export type { ViettelTtsCredentials, ViettelVoice } from './viettel-tts.js';
export {
  resolveOpenAiTtsCredentials,
  generateOpenAiTts,
  OPENAI_TTS_VOICES,
  OPENAI_TTS_DEFAULT_BASE_URL,
} from './openai-tts.js';
export type { OpenAiTtsCredentials, OpenAiVoice } from './openai-tts.js';
export {
  resolveElevenLabsCredentials,
  generateElevenLabsTts,
  ELEVENLABS_DEFAULT_VOICES,
  ELEVENLABS_DEFAULT_BASE_URL,
} from './elevenlabs-tts.js';
export type { ElevenLabsCredentials, ElevenLabsVoice } from './elevenlabs-tts.js';
export { resolveFfmpegPath } from './ffmpeg.js';
