import { auditCacheHygiene } from './hygiene.ts';
import { minifyContent, type MinifyMode } from './minify.ts';
import type {
  Diagnostic,
  LumiverseMarker,
  LumiversePlacementBinding,
  LumiversePosition,
  LumiverseRawBlock,
  LumiverseRegexScript,
  LumiverseRole,
  LumiverseSelectOption,
  LumiverseV1Preset,
  LumiverseVariableDef,
  LumiverseVariableType,
  LumiverseVariableValue,
} from './types.ts';
import { createIdResolver } from './uuid.ts';

// ============================================================================
// Typed Slot Primitive (Generic Hook Channel — Zero Preset-Specific Logic)
// ============================================================================

export interface Slot<T> {
  readonly name: string;
  readonly _phantom?: T;
}

export function createSlot<T>(name: string): Slot<T> {
  return { name };
}

// ============================================================================
// Authoring Input Types (Optional IDs — Auto-Generated via UUIDv5!)
// ============================================================================

export interface VariableInput {
  id?: string;
  name: string;
  label: string;
  type: LumiverseVariableType;
  defaultValue?: LumiverseVariableValue;
  /** Logical option `value` (or array for multiselect) resolved to its materialized option `id` */
  defaultOption?: string | string[];
  /** Optional saved preset override stored in `promptVariables` when distinct from `defaultValue` */
  initialValue?: LumiverseVariableValue;
  /** Logical option `value` (or array) for `promptVariables` when distinct from `defaultOption` */
  initialOption?: string | string[];
  description?: string;
  options?:
    | Array<{ id?: string; label: string; value: string }>
    | ((rt: RenderContext) => Array<{ id?: string; label: string; value: string }>);
  min?: number;
  max?: number;
  step?: number;
  separator?: string;
  rows?: number;
  placeholder?: string;
}

export interface PlacementBindingInput {
  /** Explicit variable UUID (legacy) or omit and set `variableName` for deterministic UUIDv5 resolution */
  variableId?: string;
  /** Logical variable name resolved automatically to its materialized UUID */
  variableName?: string;
  /** Keyed by explicit option ID or logical option `value` (resolved automatically to option ID) */
  options: Record<
    string,
    {
      role: LumiverseRole;
      position: LumiversePosition;
      depth: number;
    }
  >;
}

export type RegexScriptInput = Omit<LumiverseRegexScript, 'script_id'> & {
  /** Stable logical key used for deterministic UUIDv5 `script_id` generation */
  key?: string;
  /** Optional explicit `script_id` override */
  script_id?: string;
};

export interface BlockInput {
  /** Stable logical key (used for deterministic UUIDv5 generation & referencing) */
  key: string;
  /** Optional explicit UUID override (auto-generated deterministically if omitted) */
  id?: string;
  name: string;
  role?: LumiverseRole;
  position?: LumiversePosition;
  depth?: number;
  enabled?: boolean;
  marker?: LumiverseMarker;
  isLocked?: boolean;
  color?: string | null;
  injectionTrigger?: string[];
  categoryMode?: string | null;
  characterTagTrigger?: string[];
  placementBinding?: PlacementBindingInput;
  stashId?: string;
  /** UI variables attached directly to this block */
  variables?: VariableInput[];
  /** Static string or Pass-2 render callback receiving finalized slots & reset vars */
  content: string | ((rt: RenderContext) => string);
}

export interface GroupInput {
  /** Stable logical key (used for deterministic UUIDv5 generation) */
  key: string;
  /** Optional explicit UUID override */
  id?: string;
  name: string;
  role?: LumiverseRole;
  position?: LumiversePosition;
  depth?: number;
  enabled?: boolean;
  isLocked?: boolean;
  color?: string | null;
  categoryMode?: string | null;
  injectionTrigger?: string[];
  characterTagTrigger?: string[];
  /** Auto-generate `savedChildEnabled` map from materialized child blocks */
  savedChildEnabled?: boolean;
  /** Optional header content (static or Pass-2 renderer, e.g. Block 00 state reset!) */
  content?: string | ((rt: RenderContext) => string);
  /** UI variables attached to this category group */
  variables?: VariableInput[];
  /** Optional display order override for UI variables on this group */
  variableOrder?: string[];
}

export interface GroupBuilder {
  readonly key: string;
  /** Declare a UI variable on this group (colocated with its block!) */
  variable(v: VariableInput): this;
  /** Append a child block to this group */
  block(b: BlockInput): this;
  /** Set or replace this group's header content */
  content(c: string | ((rt: RenderContext) => string)): this;
  /** Apply nested plugins scoped to this group */
  use(...plugins: Plugin[]): this;
}

/**
 * Pass 1 context passed to every Plugin's `setup(ctx)` function.
 */
export interface PluginContext {
  /** Preset slug */
  readonly slug: string;
  /** Define or extend a category group inline (colocated!) */
  group(spec: GroupInput, configure?: (g: GroupBuilder) => void): GroupBuilder;
  /** Retrieve an existing group by key (for cross-plugin contributions) */
  getGroup(key: string): GroupBuilder;
  /** Register a top-level (ungrouped) block */
  block(spec: BlockInput): void;
  /** Contribute an item into any typed user-defined Slot<T> */
  emit<T>(slot: Slot<T>, item: T, order?: number): void;
  /** Register runtime variable name(s) that should be wiped on turn reset */
  registerResetVars(...names: string[]): void;
  /** Attach a UI variable to an existing group (helper for modular plugins) */
  groupVariable(groupKey: string, v: VariableInput): void;
  /** Compose child plugins */
  use(...plugins: Plugin[]): void;
}

/**
 * Pass 2 context passed to lazy `content: (rt) => string` renderers
 * AFTER all plugins have executed Pass 1.
 */
export interface RenderContext {
  /** Read all items emitted into a typed Slot<T>, sorted by order */
  read<T>(slot: Slot<T>): T[];
  /** Every runtime variable written via `setvar` across all blocks + explicit `registerResetVars`, excluding UI vars */
  resetVars(): string[];
  /** All UI variable names across the preset */
  uiVarNames(): ReadonlySet<string>;
}

/**
 * THE ONE UNIVERSAL PRIMITIVE.
 * Minds, trackers, craft modules, Easel addons, kill-switches, extensions,
 * and entire categories are all just `Plugin`s composed with `.use(...)`.
 */
export interface Plugin {
  readonly name?: string;
  setup(ctx: PluginContext): void;
}

export function definePlugin(
  setupOrName: string | ((ctx: PluginContext) => void),
  maybeSetup?: (ctx: PluginContext) => void,
): Plugin {
  if (typeof setupOrName === 'function') {
    return { setup: setupOrName };
  }
  if (!maybeSetup) {
    throw new Error(`definePlugin("${setupOrName}") requires a setup function.`);
  }
  return { name: setupOrName, setup: maybeSetup };
}

// ============================================================================
// Preset Definition & Compilation Engine
// ============================================================================

export interface PresetMetadata {
  name: string;
  description?: string;
  coverUrl?: string | null;
  presetVersion?: string | null;
  lumihubMeta?: Record<string, unknown>;
  passthroughMetadata?: Record<string, unknown>;
  createdAt?: number;
  updatedAt?: number;
  cacheRevision?: number;
  source?: Record<string, unknown>;
  isDefault?: boolean;
  samplerOverrides?: Record<string, unknown>;
  customBody?: Record<string, unknown>;
  promptBehavior?: Record<string, unknown>;
  completionSettings?: Record<string, unknown>;
  advancedSettings?: Record<string, unknown>;
  modelProfiles?: Record<string, unknown>;
  lastProfileKey?: string | null;
  extensions?: Record<string, unknown>;
}

export interface PresetDefinition {
  /** Stable slug used for deterministic UUIDv5 namespace and output filenames */
  slug: string;
  metadata: PresetMetadata;
  /** Top-level plugins composing the entire preset */
  plugins: Plugin[];
  /** Optional static or Pass-2 slot-collected regex scripts (emitted to `regex_scripts` & `extensions.regex_scripts`) */
  regexScripts?: RegexScriptInput[] | ((rt: RenderContext) => RegexScriptInput[]);
  /** Optional explicit legacy UUID map (`"block:<key>"`, `"cat:<key>"`, `"var:<cat>:<name>"`, `"opt:<var>:<val>"`, `"regex:<key>"`) */
  legacyIds?: Readonly<Record<string, string>>;
  /** Optional canonical ordering hint for Block 00 reset variables */
  resetVarOrder?: readonly string[];
  /** KV-cache hygiene mode ('strict' | 'warn' | 'off', default 'warn') */
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  /** Content minification mode ('off' | 'safe' | 'aggressive', default 'off') */
  minify?: MinifyMode;
  /** SillyTavern generation defaults */
  sillytavern?: {
    characterId?: number;
    temperature?: number;
    top_p?: number;
    openai_max_context?: number;
    openai_max_tokens?: number;
  };
}

export function definePreset(def: PresetDefinition): PresetDefinition {
  return def;
}

export interface CompiledPreset {
  preset: LumiverseV1Preset;
  diagnostics: Diagnostic[];
  resetVars: string[];
  stats: {
    blocksCount: number;
    uiVariablesCount: number;
    resetVariablesCount: number;
    regexScriptsCount: number;
    rawChars: number;
    minifiedChars: number;
  };
}

interface InternalGroup {
  spec: GroupInput;
  variables: VariableInput[];
  blocks: BlockInput[];
}

function extractSetVars(content: string): string[] {
  return [...new Set([...content.matchAll(/\{\{setvar::([^:}]+)/g)].map((m) => m[1]!.trim()))];
}

export function compilePreset(
  def: PresetDefinition,
  options?: { minify?: MinifyMode; cacheHygieneMode?: 'strict' | 'warn' | 'off' },
): CompiledPreset {
  const diagnostics: Diagnostic[] = [];
  const minifyMode = options?.minify ?? def.minify ?? 'off';
  const hygieneMode = options?.cacheHygieneMode ?? def.cacheHygieneMode ?? 'warn';
  const resolveId = createIdResolver(def.slug, def.legacyIds);

  const groups: InternalGroup[] = [];
  const groupMap = new Map<string, InternalGroup>();
  const topBlocks: BlockInput[] = [];
  const topLevelEntries: Array<
    { kind: 'group'; group: InternalGroup } | { kind: 'block'; block: BlockInput }
  > = [];
  const slotData = new Map<string, Array<{ item: unknown; order: number; seq: number }>>();
  const explicitResetVars = new Set<string>();
  let emitSeq = 0;

  const makeGroupBuilder = (grp: InternalGroup): GroupBuilder => {
    const builder: GroupBuilder = {
      key: grp.spec.key,
      variable(v: VariableInput) {
        if (!grp.variables.some((existing) => existing.name === v.name)) {
          grp.variables.push(v);
        }
        return builder;
      },
      block(b: BlockInput) {
        grp.blocks.push(b);
        return builder;
      },
      content(c: string | ((rt: RenderContext) => string)) {
        grp.spec.content = c;
        return builder;
      },
      use(...plugins: Plugin[]) {
        for (const p of plugins) p.setup(pluginCtx);
        return builder;
      },
    };
    return builder;
  };

  const pluginCtx: PluginContext = {
    slug: def.slug,
    group(spec: GroupInput, configure?: (g: GroupBuilder) => void): GroupBuilder {
      let grp = groupMap.get(spec.key);
      if (!grp) {
        grp = {
          spec: { ...spec },
          variables: [...(spec.variables ?? [])],
          blocks: [],
        };
        groups.push(grp);
        groupMap.set(spec.key, grp);
        topLevelEntries.push({ kind: 'group', group: grp });
      } else {
        // Merge extra metadata if re-opened
        if (spec.content !== undefined) grp.spec.content = spec.content;
        if (spec.variableOrder) grp.spec.variableOrder = spec.variableOrder;
        if (spec.savedChildEnabled !== undefined) grp.spec.savedChildEnabled = spec.savedChildEnabled;
        if (spec.color !== undefined) grp.spec.color = spec.color;
        if (spec.categoryMode !== undefined) grp.spec.categoryMode = spec.categoryMode;
        if (spec.injectionTrigger !== undefined) grp.spec.injectionTrigger = spec.injectionTrigger;
        if (spec.characterTagTrigger !== undefined) {
          grp.spec.characterTagTrigger = spec.characterTagTrigger;
        }
        for (const v of spec.variables ?? []) {
          if (!grp.variables.some((e) => e.name === v.name)) grp.variables.push(v);
        }
      }
      const builder = makeGroupBuilder(grp);
      if (configure) configure(builder);
      return builder;
    },
    getGroup(key: string): GroupBuilder {
      const grp = groupMap.get(key);
      if (!grp) {
        throw new Error(`Unknown group "${key}" — declare it with ctx.group() first.`);
      }
      return makeGroupBuilder(grp);
    },
    block(spec: BlockInput) {
      topBlocks.push(spec);
      topLevelEntries.push({ kind: 'block', block: spec });
    },
    emit<T>(slot: Slot<T>, item: T, order = 1000) {
      const list = slotData.get(slot.name) ?? [];
      list.push({ item, order, seq: emitSeq++ });
      slotData.set(slot.name, list);
    },
    registerResetVars(...names: string[]) {
      for (const n of names) explicitResetVars.add(n);
    },
    groupVariable(groupKey: string, v: VariableInput) {
      const grp = groupMap.get(groupKey);
      if (!grp) {
        diagnostics.push({
          level: 'error',
          code: 'UNKNOWN_GROUP',
          message: `Variable "${v.name}" targets unknown group "${groupKey}".`,
        });
        return;
      }
      if (!grp.variables.some((e) => e.name === v.name)) {
        grp.variables.push(v);
      }
    },
    use(...plugins: Plugin[]) {
      for (const p of plugins) p.setup(pluginCtx);
    },
  };

  // ==========================================================================
  // Pass 1: Execute every plugin's setup(ctx)
  // ==========================================================================
  for (const plugin of def.plugins) {
    plugin.setup(pluginCtx);
  }

  // Sort each group's UI variables if variableOrder was declared
  for (const grp of groups) {
    if (grp.spec.variableOrder) {
      const orderIdx = new Map(grp.spec.variableOrder.map((n, i) => [n, i]));
      grp.variables.sort(
        (a, b) => (orderIdx.get(a.name) ?? 10000) - (orderIdx.get(b.name) ?? 10000),
      );
    }
  }

  // Collect ALL UI variable names across all groups and blocks
  const uiVarNameSet = new Set<string>();
  for (const grp of groups) {
    for (const v of grp.variables) uiVarNameSet.add(v.name);
    for (const b of grp.blocks) {
      for (const v of b.variables ?? []) uiVarNameSet.add(v.name);
    }
  }
  for (const b of topBlocks) {
    for (const v of b.variables ?? []) uiVarNameSet.add(v.name);
  }

  // Discover all runtime `setvar` variables written by static blocks + explicit registrations
  const discoveredResetVars = new Set<string>(explicitResetVars);
  const scanStatic = (c?: string | ((rt: RenderContext) => string)) => {
    if (typeof c === 'string') {
      for (const v of extractSetVars(c)) discoveredResetVars.add(v);
    }
  };
  for (const grp of groups) {
    scanStatic(grp.spec.content);
    for (const b of grp.blocks) scanStatic(b.content);
  }
  for (const b of topBlocks) scanStatic(b.content);

  // Build RenderContext (Pass 2) — first resolve all non-reset dynamic blocks so any
  // `setvar` emitted by dynamic assembly blocks (like Secret Drawer) is ALSO discovered!
  const readSlot = <T>(slot: Slot<T>): T[] => {
    const entries = slotData.get(slot.name);
    if (!entries) return [];
    return [...entries]
      .sort((a, b) => a.order - b.order || a.seq - b.seq)
      .map((e) => e.item as T);
  };

  const computeOrderedResetVars = (): string[] => {
    const safe: string[] = [];
    const seen = new Set<string>();
    const add = (v: string) => {
      if (seen.has(v)) return;
      if (uiVarNameSet.has(v)) {
        diagnostics.push({
          level: 'error',
          code: 'RESET_WIPES_UI_VAR',
          message: `Runtime variable "${v}" collides with a UI control variable.`,
        });
        return;
      }
      seen.add(v);
      safe.push(v);
    };
    for (const v of def.resetVarOrder ?? []) {
      if (discoveredResetVars.has(v)) add(v);
    }
    for (const v of discoveredResetVars) add(v);
    return safe;
  };

  let cachedResetVars: string[] | null = null;
  const rt: RenderContext = {
    read: readSlot,
    resetVars: () => {
      if (!cachedResetVars) {
        cachedResetVars = computeOrderedResetVars();
      }
      return cachedResetVars;
    },
    uiVarNames: () => uiVarNameSet,
  };

  // Pre-render non-group dynamic blocks first so their `setvar` writes feed `discoveredResetVars`
  const renderedBlockContent = new Map<BlockInput, string>();
  for (const grp of groups) {
    for (const b of grp.blocks) {
      const raw = typeof b.content === 'function' ? b.content(rt) : b.content;
      renderedBlockContent.set(b, raw);
      if (typeof b.content === 'function') {
        for (const v of extractSetVars(raw)) discoveredResetVars.add(v);
      }
    }
  }
  for (const b of topBlocks) {
    const raw = typeof b.content === 'function' ? b.content(rt) : b.content;
    renderedBlockContent.set(b, raw);
    if (typeof b.content === 'function') {
      for (const v of extractSetVars(raw)) discoveredResetVars.add(v);
    }
  }
  // Reset cache so group header renderers (e.g. Block 00 state reset!) see ALL discovered vars
  cachedResetVars = null;

  // ==========================================================================
  // Pass 2: Materialize LumiverseRawBlock[] with deterministic UUIDv5s & minify
  // ==========================================================================
  interface MaterializedVarBag {
    defs: LumiverseVariableDef[];
    initialValues: Record<string, LumiverseVariableValue>;
  }

  const allMaterializedVarsByName = new Map<string, LumiverseVariableDef>();

  const resolveOptionRef = (
    ref: string,
    options: LumiverseSelectOption[] | undefined,
    context: { code: string; source: string; label: string },
  ): string => {
    if (!options || options.length === 0) {
      diagnostics.push({
        level: 'error',
        code: context.code,
        source: context.source,
        message: `${context.label} "${ref}" cannot be resolved because no options are defined.`,
      });
      return ref;
    }
    const byValue = options.find((o) => o.value === ref);
    if (byValue) return byValue.id;
    const byId = options.find((o) => o.id === ref);
    if (byId) return byId.id;
    diagnostics.push({
      level: 'error',
      code: context.code,
      source: context.source,
      message: `${context.label} "${ref}" does not match any option value or id.`,
    });
    return ref;
  };

  const resolveOptionOrList = (
    ref: string | string[],
    options: LumiverseSelectOption[] | undefined,
    context: { code: string; source: string; label: string },
  ): string | string[] =>
    Array.isArray(ref)
      ? ref.map((item) => resolveOptionRef(item, options, context))
      : resolveOptionRef(ref, options, context);

  const fallbackDefaultValue = (type: VariableInput['type']): LumiverseVariableValue => {
    if (type === 'multiselect') return [];
    if (type === 'switch' || type === 'number' || type === 'slider') return 0;
    return '';
  };

  const materializeVars = (
    ownerKey: string,
    vars?: VariableInput[],
  ): MaterializedVarBag | undefined => {
    if (!vars || vars.length === 0) return undefined;
    const initialValues: Record<string, LumiverseVariableValue> = {};
    const defs = vars.map((v) => {
      let options: LumiverseSelectOption[] | undefined;
      if (v.options !== undefined) {
        const resolvedOptions = typeof v.options === 'function' ? v.options(rt) : v.options;
        options = resolvedOptions.map((o): LumiverseSelectOption => ({
          id: resolveId('opt', `${v.name}:${o.value}`, o.id),
          label: o.label,
          value: o.value,
        }));
      }

      const defaultValue: LumiverseVariableValue =
        v.defaultOption !== undefined
          ? resolveOptionOrList(v.defaultOption, options, {
              code: 'UNRESOLVED_OPTION_REF',
              source: `${ownerKey}:${v.name}`,
              label: `Variable "${v.name}" defaultOption`,
            })
          : (v.defaultValue ?? fallbackDefaultValue(v.type));

      const initialValue: LumiverseVariableValue =
        v.initialOption !== undefined
          ? resolveOptionOrList(v.initialOption, options, {
              code: 'UNRESOLVED_OPTION_REF',
              source: `${ownerKey}:${v.name}`,
              label: `Variable "${v.name}" initialOption`,
            })
          : v.initialValue !== undefined
            ? v.initialValue
            : defaultValue;

      const defVar: LumiverseVariableDef = {
        id: resolveId('var', `${ownerKey}:${v.name}`, v.id),
        name: v.name,
        label: v.label,
        type: v.type,
        defaultValue,
      };
      if (v.description !== undefined) defVar.description = v.description;
      if (options !== undefined) defVar.options = options;
      if (v.min !== undefined) defVar.min = v.min;
      if (v.max !== undefined) defVar.max = v.max;
      if (v.step !== undefined) defVar.step = v.step;
      if (v.separator !== undefined) defVar.separator = v.separator;
      if (v.rows !== undefined) defVar.rows = v.rows;
      if (v.placeholder !== undefined) defVar.placeholder = v.placeholder;

      if (allMaterializedVarsByName.has(v.name)) {
        diagnostics.push({
          level: 'error',
          code: 'DUPLICATE_VARIABLE_NAME',
          source: ownerKey,
          message: `Duplicate UI variable name "${v.name}" declared on "${ownerKey}".`,
        });
      }
      initialValues[v.name] = initialValue;
      allMaterializedVarsByName.set(v.name, defVar);
      return defVar;
    });
    return { defs, initialValues };
  };

  const pendingPlacementBindings: Array<{
    block: LumiverseRawBlock;
    input: PlacementBindingInput;
    localVars?: LumiverseVariableDef[];
  }> = [];

  const resolvePlacementBinding = (
    blockName: string,
    input: PlacementBindingInput,
    localVars?: LumiverseVariableDef[],
  ): LumiversePlacementBinding => {
    const targetVar = input.variableName
      ? (localVars?.find((v) => v.name === input.variableName) ??
        allMaterializedVarsByName.get(input.variableName))
      : input.variableId
        ? (localVars?.find((v) => v.id === input.variableId) ??
          [...allMaterializedVarsByName.values()].find((v) => v.id === input.variableId))
        : undefined;

    if (!targetVar) {
      if (input.variableName) {
        diagnostics.push({
          level: 'error',
          code: 'UNRESOLVED_PLACEMENT_VAR',
          source: blockName,
          message: `placementBinding on "${blockName}" references unknown variable "${input.variableName}".`,
        });
      } else {
        diagnostics.push({
          level: 'warning',
          code: 'UNRESOLVED_PLACEMENT_VAR',
          source: blockName,
          message: `placementBinding on "${blockName}" references unmatched variableId "${input.variableId ?? ''}".`,
        });
      }
      return { variableId: input.variableId ?? '', options: { ...input.options } };
    }

    const resolvedOptions: LumiversePlacementBinding['options'] = {};
    for (const [optKey, placement] of Object.entries(input.options)) {
      const resolvedKey = resolveOptionRef(optKey, targetVar.options, {
        code: 'UNRESOLVED_PLACEMENT_OPTION',
        source: blockName,
        label: `placementBinding option on "${blockName}" (variable "${targetVar.name}")`,
      });
      resolvedOptions[resolvedKey] = placement;
    }
    return { variableId: targetVar.id, options: resolvedOptions };
  };

  const blocks: LumiverseRawBlock[] = [];
  const promptVariables: Record<string, Record<string, LumiverseVariableValue>> = {};
  const seenBlockIds = new Set<string>();
  let rawChars = 0;
  let minifiedChars = 0;

  const recordPromptVars = (blockId: string, bag?: MaterializedVarBag) => {
    if (!bag || bag.defs.length === 0) return;
    promptVariables[blockId] = { ...bag.initialValues };
  };

  const pushBlock = (b: LumiverseRawBlock) => {
    if (seenBlockIds.has(b.id)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_BLOCK_ID',
        message: `Duplicate block id "${b.id}" on block "${b.name}".`,
      });
    }
    seenBlockIds.add(b.id);
    blocks.push(b);
  };

  const finalizeContent = (raw: string): string => {
    rawChars += raw.length;
    const final = minifyContent(raw, minifyMode);
    minifiedChars += final.length;
    return final;
  };

  const materializeChild = (
    b: BlockInput,
    groupKey: string | null,
    groupId: string | null,
  ): LumiverseRawBlock | null => {
    const raw = renderedBlockContent.get(b) ?? '';
    // Skip empty dynamic blocks that intentionally opted out (e.g. turn rolls when 0 roll hooks exist)
    if (typeof b.content === 'function' && raw.length === 0) return null;

    const idKey = groupKey ? `${groupKey}:${b.key}` : b.key;
    const blockId = resolveId('block', idKey, b.id);
    const varBag = materializeVars(b.key, b.variables);

    const out: LumiverseRawBlock = {
      id: blockId,
      name: b.name,
      role: b.role ?? 'system',
      content: finalizeContent(raw),
      enabled: b.enabled ?? true,
      position: b.position ?? 'pre_history',
      depth: b.depth ?? 0,
      marker: b.marker ?? null,
      isLocked: b.isLocked ?? false,
      color: b.color ?? null,
      injectionTrigger: b.injectionTrigger ?? [],
      group: groupId,
      categoryMode: b.categoryMode ?? null,
      characterTagTrigger: b.characterTagTrigger ?? [],
    };
    if (varBag) {
      out.variables = varBag.defs;
      recordPromptVars(blockId, varBag);
    }
    if (b.placementBinding) {
      pendingPlacementBindings.push({
        block: out,
        input: b.placementBinding,
        localVars: varBag?.defs,
      });
    }
    if (b.stashId) out.stashId = b.stashId;
    pushBlock(out);
    return out;
  };

  for (const entry of topLevelEntries) {
    if (entry.kind === 'block') {
      materializeChild(entry.block, null, null);
      continue;
    }

    const grp = entry.group;
    const catId = resolveId('cat', grp.spec.key, grp.spec.id);
    const rawHeader =
      typeof grp.spec.content === 'function'
        ? grp.spec.content(rt)
        : (grp.spec.content ?? '');
    const catVarBag = materializeVars(grp.spec.key, grp.variables);

    const catBlock: LumiverseRawBlock = {
      id: catId,
      name: grp.spec.name,
      role: grp.spec.role ?? 'system',
      content: finalizeContent(rawHeader),
      enabled: grp.spec.enabled ?? true,
      position: grp.spec.position ?? 'pre_history',
      depth: grp.spec.depth ?? 0,
      marker: 'category',
      isLocked: grp.spec.isLocked ?? false,
      color: grp.spec.color ?? null,
      injectionTrigger: grp.spec.injectionTrigger ?? [],
      group: null,
      categoryMode: grp.spec.categoryMode ?? null,
      characterTagTrigger: grp.spec.characterTagTrigger ?? [],
    };
    if (catVarBag) {
      catBlock.variables = catVarBag.defs;
      recordPromptVars(catId, catVarBag);
    }
    pushBlock(catBlock);

    const savedChildEnabled: Record<string, boolean> = {};
    for (const child of grp.blocks) {
      const materialized = materializeChild(child, grp.spec.key, catId);
      if (materialized && grp.spec.savedChildEnabled) {
        savedChildEnabled[materialized.id] = materialized.enabled;
      }
    }
    if (grp.spec.savedChildEnabled) {
      catBlock.savedChildEnabled = savedChildEnabled;
    }
  }

  // Resolve deferred placementBindings now that ALL block/group variables exist
  for (const pending of pendingPlacementBindings) {
    pending.block.placementBinding = resolvePlacementBinding(
      pending.block.name,
      pending.input,
      pending.localVars,
    );
  }

  // Materialize optional regex_scripts (with stable, position-independent UUIDv5 script_id resolution)
  const rawRegexInputs =
    typeof def.regexScripts === 'function' ? def.regexScripts(rt) : (def.regexScripts ?? []);
  const seenRegexIds = new Set<string>();
  const materializedRegexScripts: LumiverseRegexScript[] = rawRegexInputs.map((r) => {
    const { key, script_id, ...rest } = r;
    const resolvedKey = key ?? `${r.folder ?? 'default'}:${r.name}`;
    const resolvedId = resolveId('regex', resolvedKey, script_id);
    if (resolvedId && seenRegexIds.has(resolvedId)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_REGEX_SCRIPT_ID',
        source: r.name,
        message: `Duplicate regex script_id "${resolvedId}" on script "${r.name}" (provide a unique \`key\`).`,
      });
    }
    if (resolvedId) seenRegexIds.add(resolvedId);
    return {
      ...rest,
      script_id: resolvedId,
    };
  });

  // Run KV-cache hygiene audit
  diagnostics.push(...auditCacheHygiene(blocks, hygieneMode));

  const finalResetVars = rt.resetVars();
  const meta = def.metadata;

  const preset: LumiverseV1Preset = {
    name: meta.name,
    description: meta.description ?? '',
    coverUrl: meta.coverUrl ?? null,
    presetVersion: meta.presetVersion ?? null,
    lumihubMeta: meta.lumihubMeta ?? {},
    passthroughMetadata: meta.passthroughMetadata ?? {},
    schemaVersion: 1,
    createdAt: meta.createdAt ?? 0,
    updatedAt: meta.updatedAt ?? 0,
    cacheRevision: meta.cacheRevision ?? 1,
    blocks,
    source: meta.source ?? {},
    isDefault: meta.isDefault ?? false,
    samplerOverrides: meta.samplerOverrides ?? {},
    customBody: meta.customBody ?? { enabled: false, rawJson: '{}' },
    promptBehavior: meta.promptBehavior ?? {},
    completionSettings: meta.completionSettings ?? {},
    advancedSettings: meta.advancedSettings ?? {},
    modelProfiles: meta.modelProfiles ?? {},
    lastProfileKey: meta.lastProfileKey ?? null,
    promptVariables,
    ...(materializedRegexScripts.length > 0
      ? {
          regex_scripts: materializedRegexScripts,
          extensions: {
            ...(meta.extensions ?? {}),
            regex_scripts: materializedRegexScripts,
          },
        }
      : meta.extensions
        ? { extensions: meta.extensions }
        : {}),
  };

  return {
    preset,
    diagnostics,
    resetVars: finalResetVars,
    stats: {
      blocksCount: blocks.length,
      uiVariablesCount: uiVarNameSet.size,
      resetVariablesCount: finalResetVars.length,
      regexScriptsCount: materializedRegexScripts.length,
      rawChars,
      minifiedChars,
    },
  };
}
