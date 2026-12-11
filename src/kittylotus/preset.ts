import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePreset, type Plugin } from '../../compiler/engine.ts';
import { defaultModelAdapters } from './adapters/index.ts';
import { kittySlots } from './dsl.ts';
import { defaultGenres } from './genres/index.ts';
import { defaultNameLocales } from './locales/index.ts';
import { KITTYLOTUS_METADATA } from './metadata.ts';
import { defaultRegexPacks } from './regex-packs/index.ts';
import { readmeSection } from './sections/readme.ts';
import { alwaysOnSection } from './sections/always-on.ts';
import { gabrielleSection } from './sections/gabrielle.ts';
import { narrativeControlSection } from './sections/narrative-control.ts';
import { outputShapeSection } from './sections/output-shape.ts';
import { styleSection } from './sections/style.ts';
import { storyGenreSection } from './sections/story-genre.ts';
import { decorRegexesSection } from './sections/decor-regexes.ts';
import { sceneRegexesSection } from './sections/scene-regexes.ts';
import { visualsMediaSection } from './sections/visuals-media.ts';
import { characterBehaviorSection } from './sections/character-behavior.ts';
import { erosSection } from './sections/eros.ts';
import { thanatosSection } from './sections/thanatos.ts';
import { antagonistSection } from './sections/antagonist.ts';
import { recordsStateSection } from './sections/records-state.ts';
import { dndModeSection } from './sections/dnd-mode.ts';
import { extrasSection } from './sections/extras.ts';
import { contextLoreSection } from './sections/context-lore.ts';
import { cotUtilitiesSection } from './sections/cot-utilities.ts';
import { rollsSection } from './sections/rolls.ts';
import { anchorsSection } from './sections/anchors.ts';
import { defaultSocialPlatforms } from './social/index.ts';
import { defaultSubgenres } from './subgenres/index.ts';

const LEGACY_IDS_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'legacy-ids.json');
const legacyIds = JSON.parse(fs.readFileSync(LEGACY_IDS_PATH, 'utf8')) as Record<string, string>;

export interface KittyLotusCompositionOptions {
  adapters?: Plugin[];
  genres?: Plugin[];
  subgenres?: Plugin[];
  socialPlatforms?: Plugin[];
  locales?: Plugin[];
  regexPacks?: Plugin[];
  /** Pass false to use compiler-generated deterministic UUIDv5s instead of legacy upstream UUIDs */
  useLegacyIds?: boolean;
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  minify?: 'off' | 'safe' | 'aggressive';
}

/**
 * Composes KittyLotus using the compiler's ONE universal primitive
 * (`definePlugin` + `createSlot<T>`). Override `adapters`, `genres`,
 * `subgenres`, `socialPlatforms`, `locales`, or `regexPacks` to cleanly
 * add or remove modules — every dropdown, resolver branch, guard expression,
 * and regex pack updates automatically!
 */
export function createKittyLotusPreset(opts: KittyLotusCompositionOptions = {}) {
  const adapters = opts.adapters ?? defaultModelAdapters;
  const genres = opts.genres ?? defaultGenres;
  const subgenres = opts.subgenres ?? defaultSubgenres;
  const socialPlatforms = opts.socialPlatforms ?? defaultSocialPlatforms;
  const locales = opts.locales ?? defaultNameLocales;
  const regexPacks = opts.regexPacks ?? defaultRegexPacks;

  return definePreset({
    slug: 'kittylotus-lumiverse',
    metadata: KITTYLOTUS_METADATA,
    ...(opts.useLegacyIds === false ? {} : { legacyIds }),
    cacheHygieneMode: opts.cacheHygieneMode ?? 'warn',
    minify: opts.minify ?? 'off',
    regexScripts: (rt) => rt.read(kittySlots.regexScripts),
    sillytavern: {
      characterId: 100001,
      temperature: 1.0,
      top_p: 0.95,
      openai_max_context: 128000,
      openai_max_tokens: 30000,
    },
    plugins: [
      readmeSection,
      alwaysOnSection,
      gabrielleSection,
      narrativeControlSection,
      outputShapeSection,
      styleSection,
      storyGenreSection(genres, subgenres),
      decorRegexesSection(socialPlatforms),
      sceneRegexesSection,
      visualsMediaSection,
      characterBehaviorSection,
      erosSection,
      thanatosSection,
      antagonistSection,
      recordsStateSection,
      dndModeSection,
      extrasSection(adapters),
      contextLoreSection,
      cotUtilitiesSection,
      rollsSection(locales),
      anchorsSection,
      ...regexPacks,
    ],
  });
}

export const kittyLotusPreset = createKittyLotusPreset();
export default kittyLotusPreset;
