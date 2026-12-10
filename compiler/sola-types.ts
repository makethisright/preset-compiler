export type LumiversePosition = 'pre_history' | 'in_history' | 'post_history';
export type LumiverseRole = 'system' | 'user' | 'assistant';
export type LumiverseMarker = 'category' | 'world_info_after' | 'chat_history' | null;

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
  /** Guard expression evaluated in Lumiverse syntax, e.g. "{{getvar::sola_opt_arrow}}" */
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
  /** Whether phrase takes singular "is" (default true) or plural "are" */
  plural?: boolean;
}

export interface ModuleHookSpec {
  /** Runtime variables written by this plugin — auto-added to Block 00 state reset */
  resetVars?: string[];
  /** Blueprint section(s) to inject optVar(s) into */
  blueprint?: Array<{ section: BlueprintSection; varName: string; order?: number }>;
  /** Story Review & Lightning Story Review mod_* group entries */
  reviewMods?: Array<{ group: ReviewModGroup; varName: string; order?: number }>;
  /** Sola's Easel audit check_* entries */
  easelChecks?: Array<{ varName: string; order?: number }>;
  /** Sola's Easel addon section (rules block inside Easel) */
  easelSectionVar?: string;
  /** Sola's Easel addon output field inside <sola_easel> */
  easelFieldVar?: string;
  /** Sola's Easel addon output injected in Secret Drawer gated by sola_opt_easel */
  easelSecretDrawerVar?: string;
  /** Secret Drawer tracker registration */
  secretDrawer?: {
    varName: string;
    /** Included in `sola_trackers_any` flag (true for trackers/HUD/Easel; false for Chatterbox/Marginalia/Crossroads) */
    countsAsTracker: boolean;
    /** Sort order inside <sola_trackers> */
    order?: number;
  };
  /** Included in `Zero Trackers 😭` kill-switch wipe list */
  zeroTrackersVars?: string[];
  /** Included in `Zero HTML 😭` kill-switch wipe list */
  zeroHtmlVars?: string[];
  /** Exempt from <sola_hud> encapsulation reminder (`sola_box`) */
  hudExempt?: HudExemptHook;
  /** Per-turn dice roll injected into `Last Word: This Turn's Rolls 🎲` */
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
  /** Static UI variables owned directly by this category (modules/trackers also attach theirs here) */
  variables?: LumiverseVariableDef[];
  /** Explicit variable display order (optional; unspecified vars append in registration order) */
  variableOrder?: string[];
}

export interface PluginBlockSpec {
  /** Logical identifier for code references and SillyTavern prompt IDs */
  key: string;
  /** Stable Lumiverse block UUID */
  id: string;
  /** Display name in Lumiverse & SillyTavern */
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
  /** UI variables attached directly to THIS block (e.g. Memory, Model Patches, Mind Palace) */
  blockVariables?: LumiverseVariableDef[];
  /** UI variables attached to this block's PARENT CATEGORY (most switches & selects) */
  categoryVariables?: LumiverseVariableDef[];
  /** Hook declarations wired automatically across Block 00, Blueprint, Secret Drawer, Easel, Reviews, Kill-switches, Rolls */
  hooks?: ModuleHookSpec;
  /** Raw block content string or dynamic builder receiving the assembled hook registry */
  content: string | ((ctx: AssemblyContext) => string);
  /** For SillyTavern target: default enabled state if toggleable (auto-inferred from switch defaultValue if omitted) */
  stDefaultEnabled?: boolean;
  /** For SillyTavern target: optional UI variable name that gates this block (auto-inferred from content if omitted) */
  stGateVar?: string;
  stGateValue?: string | number;
}

export interface TrackerPluginInput {
  key: string;
  id: string;
  name: string;
  /** Switch variable definition (auto-attached to Category 11: Trackers) */
  switchVar: Omit<LumiverseVariableDef, 'type'>;
  /** Primary opt variable name, e.g. 'sola_opt_date' */
  optVar: string;
  /** Optional mod_* variable written by this tracker */
  modVar?: string;
  /** Optional check_* variable written by this tracker */
  checkVar?: string;
  /** Optional extra reset variables */
  extraResetVars?: string[];
  /** Role override (defaults to 'system'; e.g. D20 uses 'user') */
  role?: LumiverseRole;
  /** Position override (defaults to 'pre_history') */
  position?: LumiversePosition;
  depth?: number;
  /** Secret drawer ordering weight */
  drawerOrder?: number;
  /** Easel check ordering weight */
  easelCheckOrder?: number;
  /** Review mod group (defaults to 'presentation_hud' if modVar set) */
  reviewModGroup?: ReviewModGroup;
  /** Whether Zero Trackers kill-switch wipes this tracker (defaults to true) */
  wipedByZeroTrackers?: boolean;
  /** Optional per-turn dice roll hook (e.g. D20 Wind Roll) */
  turnRoll?: TurnRollHook;
  /** Exact Lumiverse content (or use body/comment helpers) */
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
  /** Switch/select/textarea variables added to Category 16: Extensions */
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
  /** Option entry in pick_mind select */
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
  /** Easel addon section variables (sola_easel_*) */
  easelSectionVars: string[];
  /** Easel addon output field variables (easel_*_field) */
  easelFieldVars: string[];
  /** Easel addon Secret Drawer variables (e.g. sola_easel_catalyst) */
  easelSecretDrawerVars: string[];
  /** Tracker variables that count toward sola_trackers_any */
  trackerCountVars: string[];
  /** All variables rendered inside <sola_trackers> (in order) */
  secretDrawerVars: string[];
  /** Variables wiped by Zero Trackers */
  zeroTrackersVars: string[];
  /** Variables wiped by Zero HTML */
  zeroHtmlVars: string[];
  /** HUD-exempt addons for sola_box message generation */
  hudExemptions: HudExemptHook[];
  /** Per-turn dice roll hooks for Last Word: This Turn's Rolls */
  turnRolls: TurnRollHook[];
  /** Registered Mind options for pick_mind */
  mindOptions: LumiverseSelectOption[];
  /** Check if a given variable name is registered anywhere in the preset */
  hasResetVar: (varName: string) => boolean;
}

export interface ModularPresetDefinition {
  metadata: Omit<LumiverseV1Preset, 'blocks' | 'promptVariables'>;
  /** Default pick_mind option value */
  defaultMind: string;
  /** Core runtime variables always cleared in Block 00 (beyond plugin-registered vars) */
  coreResetVars: string[];
  /** Ordered category declarations */
  categories: CategorySpec[];
  /** Modular Mind plugins (Category 00) */
  minds: MindPluginInput[];
  /** Core & optional craft/world/voice/author/beautification/intimacy/explicit/length/jailbreak/review/assembly plugins */
  modules: PluginBlockSpec[];
  /** Modular Tracker plugins (Category 11) — easy to add, modify, or tear out */
  trackers: PluginBlockSpec[];
  /** Modular HUD, Easel & Extra addon plugins (Category 12) — easy to add, modify, or tear out */
  addons: PluginBlockSpec[];
  /** Modular Extension plugins (Category 16) — easy to add, modify, or tear out */
  extensions: PluginBlockSpec[];
  /** Optional KV-cache hygiene mode ('strict' | 'warn' | 'off') */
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
