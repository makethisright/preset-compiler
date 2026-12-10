import type { CompiledPreset } from '../engine.ts';
import type { LumiverseV1Preset } from '../types.ts';

export function emitLumiverse(compiled: CompiledPreset): LumiverseV1Preset {
  return compiled.preset;
}
