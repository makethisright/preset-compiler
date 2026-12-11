/**
 * KittyLotus domain helpers & typed slots built purely on the compiler's ONE
 * universal primitive (`definePlugin` + `createSlot<T>`).
 *
 * The compiler has ZERO knowledge of Model Adapters, Story Engines, Story Facets,
 * Social Surfaces, Name Locales, or Regex Packs — all of that lives right here
 * in userland preset code!
 */
import {
  createSlot,
  definePlugin,
  type Plugin,
  type RegexScriptInput,
} from '../../compiler/engine.ts';

// ============================================================================
// KittyLotus-Owned Typed Slots (Hook Channels)
// ============================================================================

export interface ModelAdapterEntry {
  value: string;
  label: string;
  /** Case-insensitive regex pattern for `KL_MODEL_AUTOROUTE` (e.g. `'kimi|moonshot'`) */
  matchPattern: string;
  /** Exact body inside `{{case::<value>}}...{{/case}}` */
  body: string;
}

export interface GenreEntry {
  value: string;
  label: string;
  /** Exact body inside `{{elseif::{{.bw_genre}} == <value>}}...` */
  body: string;
}

export interface SubgenreEntry {
  value: string;
  label: string;
  /** Exact body inside `{{if::{{var::BOOKWORM_SUBGENRES::ison::<value>}}}}...{{/if}}` */
  body: string;
  /** Optional separator before this branch (defaults to `'\n\n'`) */
  leadingSeparator?: string;
}

export interface SocialPlatformEntry {
  value: string;
  label: string;
  /** Exact body inside `{{if::{{var::KL_SOCIAL_MODE::ison::<value>}}}}...{{/if}}` */
  body: string;
}

export interface NameLocaleEntry {
  value: string;
  label: string;
  /** Exact body inside `{{if::{{var::npc_name_locale}}::ison::<value>}}...{{/if}}` */
  body: string;
}

export const kittySlots = {
  modelAdapters: createSlot<ModelAdapterEntry>('kl:modelAdapters'),
  genres: createSlot<GenreEntry>('kl:genres'),
  subgenres: createSlot<SubgenreEntry>('kl:subgenres'),
  socialPlatforms: createSlot<SocialPlatformEntry>('kl:socialPlatforms'),
  nameLocales: createSlot<NameLocaleEntry>('kl:nameLocales'),
  regexScripts: createSlot<RegexScriptInput>('kl:regexScripts'),
} as const;

// ============================================================================
// Userland Composable Plugin Factories (All Built on `definePlugin`)
// ============================================================================

export function kittyModelAdapter(entry: ModelAdapterEntry): Plugin {
  return definePlugin(`adapter:${entry.value}`, (ctx) => {
    ctx.emit(kittySlots.modelAdapters, entry);
  });
}

export function kittyGenre(entry: GenreEntry): Plugin {
  return definePlugin(`genre:${entry.value}`, (ctx) => {
    ctx.emit(kittySlots.genres, entry);
  });
}

export function kittySubgenre(entry: SubgenreEntry): Plugin {
  return definePlugin(`subgenre:${entry.value}`, (ctx) => {
    ctx.emit(kittySlots.subgenres, entry);
  });
}

export function kittySocialPlatform(entry: SocialPlatformEntry): Plugin {
  return definePlugin(`social:${entry.value}`, (ctx) => {
    ctx.emit(kittySlots.socialPlatforms, entry);
  });
}

export function kittyNameLocale(entry: NameLocaleEntry): Plugin {
  return definePlugin(`locale:${entry.value}`, (ctx) => {
    ctx.emit(kittySlots.nameLocales, entry);
  });
}

export function kittyRegexPack(input: {
  key: string;
  scripts: readonly RegexScriptInput[];
  order?: number;
}): Plugin {
  return definePlugin(`regexPack:${input.key}`, (ctx) => {
    const baseOrder = input.order ?? 1000;
    for (const script of input.scripts) {
      ctx.emit(kittySlots.regexScripts, script, baseOrder);
    }
  });
}

// ============================================================================
// Render Helpers for KittyLotus Slot-Assembled Resolvers
// ============================================================================

export function renderSocialOrGuard(platforms: readonly SocialPlatformEntry[]): string {
  if (platforms.length === 0) return '';
  if (platforms.length === 1) {
    return `{{var::KL_SOCIAL_MODE::ison::${platforms[0]!.value}}}`;
  }
  return `{{or::${platforms.map((p) => `{{var::KL_SOCIAL_MODE::ison::${p.value}}}`).join('::')}}}`;
}

export function renderPayloadWireSocialGuard(platforms: readonly SocialPlatformEntry[]): string {
  if (platforms.length === 0) return '';
  if (platforms.length <= 3) {
    return renderSocialOrGuard(platforms);
  }
  const mid = Math.ceil(platforms.length / 2);
  const left = renderSocialOrGuard(platforms.slice(0, mid));
  const right = renderSocialOrGuard(platforms.slice(mid));
  return `{{or::${left}::${right}}}`;
}

export function renderModelAutorouteBranches(adapters: readonly ModelAdapterEntry[]): string {
  return adapters
    .map(
      (a) =>
        `{{elseif::{{matches::{{.runtime_model_name}}::${a.matchPattern}::i}}}}\n{{.active_model_route = ${a.value}}}`,
    )
    .join('\n');
}

export function renderModelAdapterCases(adapters: readonly ModelAdapterEntry[]): string {
  return adapters.map((a) => `{{case::${a.value}}}${a.body}{{/case}}`).join('\n\n');
}

export function renderGenreBranches(genres: readonly GenreEntry[]): string {
  return genres.map((g) => `{{elseif::{{.bw_genre}} == ${g.value}}}${g.body}`).join('\n\n');
}

export function renderSubgenreBranches(subgenres: readonly SubgenreEntry[]): string {
  return subgenres
    .map((s, idx) => {
      const sep = idx === 0 ? '' : (s.leadingSeparator ?? '\n\n');
      return `${sep}{{if::{{var::BOOKWORM_SUBGENRES::ison::${s.value}}}}}${s.body}{{/if}}`;
    })
    .join('');
}

export function renderSocialPlatformBranches(platforms: readonly SocialPlatformEntry[]): string {
  return platforms
    .map((p) => `{{if::{{var::KL_SOCIAL_MODE::ison::${p.value}}}}}${p.body}{{/if}}`)
    .join('\n\n');
}

export function renderNameLocaleBranches(locales: readonly NameLocaleEntry[]): string {
  return locales
    .map((l) => `{{if::{{var::npc_name_locale}}::ison::${l.value}}}${l.body}{{/if}}`)
    .join('\n');
}
