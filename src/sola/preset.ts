import { definePreset } from '../../compiler/dsl.ts';
import { defaultAddons } from './addons/index.ts';
import { SOLA_CATEGORIES } from './categories.ts';
import { defaultExtensions } from './extensions/index.ts';
import { SOLA_CORE_RESET_VARS, SOLA_METADATA } from './metadata.ts';
import { defaultMinds } from './minds/index.ts';
import { defaultModules } from './modules/index.ts';
import { defaultTrackers } from './trackers/index.ts';

/**
 * Sola V5.1 Flame Lumi — Modular Code-Driven Preset Composition
 *
 * To customize:
 * - Tear out a tracker: remove it from `trackers` (Block 00 reset, Category 11 UI switch,
 *   Secret Drawer, Zero Trackers, Easel checks, and Turn Rolls update automatically!)
 * - Add a custom tracker: write a `defineTracker(...)` file in `src/sola/trackers/` and append it here.
 * - Tear out or add an Easel addon / HUD extra / Extension / Mind: edit the matching array below.
 */
export const solaV51Preset = definePreset({
  slug: 'sola-v5.1-flame-lumi',
  metadata: SOLA_METADATA,
  defaultMind: 'riot_sola',
  coreResetVars: SOLA_CORE_RESET_VARS,
  categories: SOLA_CATEGORIES,
  minds: defaultMinds,
  modules: defaultModules,
  trackers: defaultTrackers,
  addons: defaultAddons,
  extensions: defaultExtensions,
  cacheHygieneMode: 'warn',
  sillytavern: {
    characterId: 100001,
    temperature: 1.0,
    top_p: 0.95,
    openai_max_context: 128000,
    openai_max_tokens: 30000,
  },
});

export default solaV51Preset;
