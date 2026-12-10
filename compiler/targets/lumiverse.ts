import type { AssembledPreset } from '../assemble.ts';
import type { LumiverseV1Preset } from '../types.ts';

/**
 * Emits a Lumiverse (`schemaVersion: 1`) preset JSON object from an assembled preset.
 */
export function emitLumiverse(assembled: AssembledPreset): LumiverseV1Preset {
  return assembled.preset;
}
