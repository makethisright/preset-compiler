export type LumiversePosition = 'pre_history' | 'in_history' | 'post_history';
export type LumiverseRole = 'system' | 'user' | 'assistant';
export type LumiverseMarker = 'category' | 'world_info_after' | 'chat_history' | null;

export interface Diagnostic {
  level: 'error' | 'warning';
  code: string;
  message: string;
  source?: string;
}

export interface LumiverseSelectOption {
  id: string;
  label: string;
  value: string;
}

export interface LumiverseVariableDef {
  id: string;
  name: string;
  label: string;
  type: 'select' | 'switch' | 'textarea';
  defaultValue: string | number;
  description?: string;
  options?: LumiverseSelectOption[];
  rows?: number;
  placeholder?: string;
}

export interface LumiversePlacementBinding {
  variableId: string;
  options: Record<
    string,
    {
      role: LumiverseRole;
      position: LumiversePosition;
      depth: number;
    }
  >;
}

export interface LumiverseRawBlock {
  id: string;
  name: string;
  role: LumiverseRole;
  content: string;
  enabled: boolean;
  position: LumiversePosition;
  depth: number;
  marker: LumiverseMarker;
  isLocked: boolean;
  color: string | null;
  injectionTrigger: string[];
  group: string | null;
  categoryMode: string | null;
  characterTagTrigger: string[];
  variables?: LumiverseVariableDef[];
  placementBinding?: LumiversePlacementBinding;
  stashId?: string;
}

export interface LumiverseV1Preset {
  name: string;
  description: string;
  coverUrl: string | null;
  presetVersion: string | null;
  lumihubMeta: Record<string, unknown>;
  passthroughMetadata: Record<string, unknown>;
  schemaVersion: 1;
  createdAt: number;
  updatedAt: number;
  cacheRevision: number;
  blocks: LumiverseRawBlock[];
  source: Record<string, unknown>;
  isDefault: boolean;
  samplerOverrides: Record<string, unknown>;
  customBody: Record<string, unknown>;
  promptBehavior: Record<string, unknown>;
  completionSettings: Record<string, unknown>;
  advancedSettings: Record<string, unknown>;
  modelProfiles: Record<string, unknown>;
  lastProfileKey: string | null;
  promptVariables: Record<string, Record<string, string | number>>;
}

export interface SillyTavernPrompt {
  identifier: string;
  name: string;
  system_prompt: boolean;
  enabled: boolean;
  marker: boolean;
  role: LumiverseRole;
  content: string;
  injection_position: 0 | 1;
  injection_depth: number;
  injection_order: number;
  forbid_overrides: boolean;
}

export interface SillyTavernPromptOrderEntry {
  identifier: string;
  enabled: boolean;
}

export interface SillyTavernPreset {
  name: string;
  temperature: number;
  top_p: number;
  frequency_penalty: number;
  presence_penalty: number;
  openai_max_context: number;
  openai_max_tokens: number;
  prompts: SillyTavernPrompt[];
  prompt_order: Array<{
    character_id: number;
    order: SillyTavernPromptOrderEntry[];
  }>;
  _meta: {
    generatedBy: string;
    presetSlug: string;
    presetVersion: string;
    cacheHygiene: 'strict' | 'warn' | 'off';
    resetVariablesCount: number;
  };
}

// ============================================================================
// Modular Code-First Hook DSL Types
// ============================================================================

export type BlueprintSection =
  | 'core_foundations'
  | 'core_post'
  | 'prose'
  | 'voice'
  | 'world'
  | 'intimacy'
  | 'presentation_top'
  | 'presentation_bottom'
  | 'model';

export type ReviewModGroup =
  | 'world'
  | 'intimacy'
  | 'explicit'
  | 'craft'
  | 'voice'
  | 'presentation_hud'
  | 'immhtml';

export interface TurnRollHook {
  /** Guard expression evaluated in macro syntax, e.g. "{{getvar::sola_opt_arrow}}" */
  guard: string;
  /** Roll display label, e.g. "Wind Roll for this turn" */
  label: string;
  /** Dice spec, e.g. "1d20" */
  dice: string;
  /** Optional secondary condition nested inside primary guard */
  nestedGuard?: string;
}

export interface HudExemptHook {
  /** Runtime variable checked to see if this addon is active */
  varName: string;
  /** Human phrase used in "(X, Y, and Z are exempt)" */
  phrase: string;
  /** Whether phrase takes plural "are" (default false -> "is") */
  plural?: boolean;
}

export interface ModuleHookSpec {
  /** Runtime variables written by this plugin — auto-added to Block 00 state reset */
  resetVars?: string[];
  /** Blueprint section(s) to inject optVar(s) into */
  blueprint?: Array<{ section: BlueprintSection; varName: string; order?: number }>;
  /** Story Review & Lightning Story Review mod_* group entries */
  reviewMods?: Array<{ group: ReviewModGroup; varName: string; order?: number }>;
  /** Easel audit check_* entries */
  easelChecks?: Array<{ varName: string; order?: number }>;
  /** Easel addon section (rules block inside Easel) */
  easelSectionVar?: string;
  /** Easel addon output field inside Easel container */
  easelFieldVar?: string;
  /** Easel addon output injected in Secret Drawer gated by Easel */
  easelSecretDrawerVar?: string;
  /** Secret Drawer tracker registration */
  secretDrawer?: {
    varName: string;
    /** Included in active-trackers flag (true for trackers/HUD/Easel; false for exempt extras) */
    countsAsTracker: boolean;
    /** Sort order inside tracker assembly container */
    order?: number;
  };
  /** Included in Zero Trackers kill-switch wipe list */
  zeroTrackersVars?: string[];
  /** Included in Zero HTML kill-switch wipe list */
  zeroHtmlVars?: string[];
  /** Exempt from HUD encapsulation reminder */
  hudExempt?: HudExemptHook;
  /** Per-turn dice roll injected into turn-rolls block */
  turnRoll?: TurnRollHook;
}

export interface CategorySpec {
  key: string;
  id: string;
  name: string;
  role?: LumiverseRole;
  position?: LumiversePosition;
  depth?: number;
  enabled?: boolean;
  isLocked?: boolean;
  content?: string;
  /** Static UI variables owned directly by this category (plugins also attach theirs here) */
  variables?: LumiverseVariableDef[];
  /** Explicit variable display order (optional; unspecified vars append in registration order) */
  variableOrder?: string[];
}

export interface PluginBlockSpec {
  /** Logical identifier for code references */
  key: string;
  /** Stable block UUID */
  id: string;
  /** Display name */
  name: string;
  /** Parent category key (e.g. 'trackers', 'hud_easel', 'extensions', 'prose', ...) */
  categoryKey: string;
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
  placementBinding?: LumiversePlacementBinding;
  stashId?: string;
  /** UI variables attached directly to THIS block */
  blockVariables?: LumiverseVariableDef[];
  /** UI variables attached to this block's PARENT CATEGORY */
  categoryVariables?: LumiverseVariableDef[];
  /** Hook declarations wired automatically across Block 00, Blueprint, Drawer, Easel, Reviews, Kill-switches, Rolls */
  hooks?: ModuleHookSpec;
  /** Raw block content string or dynamic builder receiving the assembled hook registry */
  content: string | ((ctx: AssemblyContext) => string);
  /** Optional SillyTavern toggle metadata */
  stDefaultEnabled?: boolean;
  stGateVar?: string;
  stGateValue?: string | number;
}

export interface TrackerPluginInput {
  key: string;
  id: string;
  name: string;
  /** Switch variable definition (auto-attached to Category: Trackers) */
  switchVar: Omit<LumiverseVariableDef, 'type'>;
  /** Primary opt variable name */
  optVar: string;
  /** Optional mod_* variable written by this tracker */
  modVar?: string;
  /** Optional check_* variable written by this tracker */
  checkVar?: string;
  /** Optional extra reset variables */
  extraResetVars?: string[];
  role?: LumiverseRole;
  position?: LumiversePosition;
  depth?: number;
  drawerOrder?: number;
  easelCheckOrder?: number;
  reviewModGroup?: ReviewModGroup;
  wipedByZeroTrackers?: boolean;
  turnRoll?: TurnRollHook;
  content: string;
}

export interface EaselAddonInput {
  key: string;
  id: string;
  name: string;
  switchVar: Omit<LumiverseVariableDef, 'type'>;
  checkVar?: string;
  easelSectionVar?: string;
  easelFieldVar?: string;
  easelSecretDrawerVar?: string;
  easelCheckOrder?: number;
  turnRoll?: TurnRollHook;
  extraResetVars?: string[];
  content: string;
}

export interface ExtensionPluginInput {
  key: string;
  id: string;
  name: string;
  categoryVariables?: LumiverseVariableDef[];
  role?: LumiverseRole;
  position?: LumiversePosition;
  depth?: number;
  enabled?: boolean;
  isLocked?: boolean;
  resetVars?: string[];
  hooks?: ModuleHookSpec;
  content: string | ((ctx: AssemblyContext) => string);
}

export interface MindPluginInput {
  key: string;
  id: string;
  name: string;
  option: LumiverseSelectOption;
  isLocked?: boolean;
  content: string;
}

export interface AssemblyContext {
  /** All runtime variables collected from every registered plugin (for Block 00 state reset) */
  resetVars: string[];
  /** Blueprint variables grouped by section */
  blueprint: Record<BlueprintSection, string[]>;
  /** Review mod_* variables grouped by review section */
  reviewMods: Record<ReviewModGroup, string[]>;
  /** Easel check_* variables in canonical order */
  easelChecks: string[];
  /** Easel addon section variables */
  easelSectionVars: string[];
  /** Easel addon output field variables */
  easelFieldVars: string[];
  /** Easel addon Secret Drawer variables */
  easelSecretDrawerVars: string[];
  /** Tracker variables that count toward active-trackers flag */
  trackerCountVars: string[];
  /** All variables rendered inside tracker assembly container (in order) */
  secretDrawerVars: string[];
  /** Variables wiped by Zero Trackers */
  zeroTrackersVars: string[];
  /** Variables wiped by Zero HTML */
  zeroHtmlVars: string[];
  /** HUD-exempt addons */
  hudExemptions: HudExemptHook[];
  /** Per-turn dice roll hooks */
  turnRolls: TurnRollHook[];
  /** Registered Mind options */
  mindOptions: LumiverseSelectOption[];
  /** Check if a given variable name is registered anywhere in the preset */
  hasResetVar: (varName: string) => boolean;
}

export interface ModularPresetDefinition {
  /** Output slug used when naming compiled artifacts (e.g. "my-preset") */
  slug?: string;
  metadata: Omit<LumiverseV1Preset, 'blocks' | 'promptVariables'>;
  /** Default mind option value */
  defaultMind: string;
  /** Baseline reset variable ordering for Block 00 */
  coreResetVars: string[];
  /** Ordered category declarations */
  categories: CategorySpec[];
  /** Modular Mind plugins */
  minds: MindPluginInput[];
  /** Core & optional module plugins */
  modules: PluginBlockSpec[];
  /** Modular Tracker plugins */
  trackers: PluginBlockSpec[];
  /** Modular HUD, Easel & Extra addon plugins */
  addons: PluginBlockSpec[];
  /** Modular Extension plugins */
  extensions: PluginBlockSpec[];
  /** KV-cache hygiene mode ('strict' | 'warn' | 'off') */
  cacheHygieneMode?: 'strict' | 'warn' | 'off';
  /** SillyTavern generation defaults */
  sillytavern?: {
    characterId?: number;
    temperature?: number;
    top_p?: number;
    openai_max_context?: number;
    openai_max_tokens?: number;
  };
}
