import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePreset, type Plugin } from '../../compiler/engine.ts';
import { defaultAddons } from './addons/index.ts';
import { defaultExtensions } from './extensions/index.ts';
import { SOLA_METADATA, SOLA_RESET_VAR_ORDER } from './metadata.ts';
import { defaultMinds } from './minds/index.ts';
import { assemblySection } from './sections/assembly.ts';
import { authorsSection } from './sections/authors.ts';
import { beautificationSection } from './sections/beautification.ts';
import { coreSection } from './sections/core.ts';
import { explicitSection } from './sections/explicit.ts';
import { extensionsSection } from './sections/extensions.ts';
import { hateFunSection } from './sections/hate-fun.ts';
import { hudEaselSection } from './sections/hud-easel.ts';
import { intimacySection } from './sections/intimacy.ts';
import { jailbreaksSection } from './sections/jailbreaks.ts';
import { lengthSection } from './sections/length.ts';
import { mindSection } from './sections/mind.ts';
import { povSection } from './sections/pov.ts';
import { proseSection } from './sections/prose.ts';
import { reviewsSection } from './sections/reviews.ts';
import { trackersSection } from './sections/trackers.ts';
import { voiceSection } from './sections/voice.ts';
import { worldSection } from './sections/world.ts';
import { defaultTrackers } from './trackers/index.ts';

const LEGACY_IDS_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'legacy-ids.json');
const legacyIds = JSON.parse(fs.readFileSync(LEGACY_IDS_PATH, 'utf8')) as Record<string, string>;

export interface SolaCompositionOptions {
  minds?: Plugin[];
  defaultMind?: string;
  trackers?: Plugin[];
  addons?: Plugin[];
  extensions?: Plugin[];
  /** Pass false to use compiler-generated deterministic UUIDv5s instead of legacy upstream UUIDs */
  useLegacyIds?: boolean;
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  minify?: 'off' | 'safe' | 'aggressive';
}

/**
 * Composes Sola V5.1 Flame Lumi using the compiler's single `Plugin` primitive.
 * Override `minds`, `trackers`, `addons`, or `extensions` to add/remove features
 * cleanly — every hook point updates automatically.
 */
export function createSolaPreset(opts: SolaCompositionOptions = {}) {
  const minds = opts.minds ?? defaultMinds;
  const trackers = opts.trackers ?? defaultTrackers;
  const addons = opts.addons ?? defaultAddons;
  const extensions = opts.extensions ?? defaultExtensions;

  return definePreset({
    slug: 'sola-v5.1-flame-lumi',
    metadata: SOLA_METADATA,
    resetVarOrder: SOLA_RESET_VAR_ORDER,
    ...(opts.useLegacyIds === false ? {} : { legacyIds }),
    cacheHygieneMode: opts.cacheHygieneMode ?? 'warn',
    minify: opts.minify ?? 'off',
    sillytavern: {
      characterId: 100001,
      temperature: 1.0,
      top_p: 0.95,
      openai_max_context: 128000,
      openai_max_tokens: 30000,
    },
    plugins: [
      mindSection(minds, opts.defaultMind ?? 'riot_sola'),
      povSection,
      coreSection,
      proseSection,
      worldSection,
      voiceSection,
      authorsSection,
      beautificationSection,
      intimacySection,
      explicitSection,
      lengthSection,
      trackersSection(trackers),
      hudEaselSection(addons),
      assemblySection,
      jailbreaksSection,
      reviewsSection,
      extensionsSection(extensions),
      hateFunSection,
    ],
  });
}

export const solaV51Preset = createSolaPreset();
export default solaV51Preset;
