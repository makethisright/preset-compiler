export type ModuleCategory = 'core' | 'prose' | 'world' | 'patches';
export type ModuleMode = 'core' | 'optional';
export type CacheScope = 'static' | 'dynamic';
export type BlockRole = 'system' | 'user' | 'assistant';
export type BlockPosition = 'pre_history' | 'in_history' | 'post_history';
export type BlockKind =
  | 'state_reset'
  | 'mind_loader'
  | 'module_loader'
  | 'assembly'
  | 'marker'
  | 'custom';

export type MarkerType =
  | 'chatHistory'
  | 'worldInfoBefore'
  | 'worldInfoAfter'
  | 'charDescription'
  | 'charPersonality'
  | 'scenario'
  | 'personaDescription'
  | 'dialogueExamples'
  | 'category';

export const MIND_BUNDLE_KEYS = [
  'heart',
  'personality',
  'ooc',
  'endearment',
  'signoff',
  'quips',
  'think',
  'law',
] as const;

export type MindBundleKey = (typeof MIND_BUNDLE_KEYS)[number];

export const HOOK_BUCKET_KEYS = ['core', 'opt', 'mod', 'check'] as const;
export type HookBucketKey = (typeof HOOK_BUCKET_KEYS)[number];

export const CATEGORY_ORDER: readonly ModuleCategory[] = [
  'core',
  'prose',
  'world',
  'patches',
];

export interface MindBundle {
  heart: string;
  personality: string;
  ooc: string;
  endearment: string;
  signoff: string;
  quips: string;
  think: string;
  law: string;
}

export interface MindDefinition {
  id: string;
  name: string;
  description: string;
  order?: number;
  enabled?: boolean;
  bundle: MindBundle;
  extraVars?: Record<string, string>;
  /** Populated by loader, stripped before schema validation */
  _sourcePath?: string;
}

export interface ModuleHooks {
  core?: string;
  opt?: string;
  mod?: string;
  check?: string;
}

export interface TargetFlags {
  lumiverse?: boolean;
  sillytavern?: boolean;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  category: ModuleCategory;
  mode: ModuleMode;
  description: string;
  switchVar?: string;
  defaultEnabled?: boolean;
  order?: number;
  cacheScope?: CacheScope;
  hooks: ModuleHooks;
  extraVars?: Record<string, string>;
  tags?: string[];
  targets?: TargetFlags;
  /** Populated by loader, stripped before schema validation */
  _sourcePath?: string;
}

export interface LayoutBlockFilter {
  modes?: ModuleMode[];
  categories?: ModuleCategory[];
  cacheScopes?: CacheScope[];
  ids?: string[];
}

export interface LayoutBlock {
  id: string;
  name: string;
  kind: BlockKind;
  role: BlockRole;
  position: BlockPosition;
  depth?: number;
  cacheScope?: CacheScope;
  enabled?: boolean;
  markerType?: MarkerType;
  filter?: LayoutBlockFilter;
  template?: string;
  targets?: TargetFlags;
}

export interface LayoutConfig {
  preset: {
    name: string;
    slug: string;
    version: string;
    author?: string;
    description?: string;
    schemaVersion: 1;
  };
  defaults: {
    mind: string;
  };
  mindSelector: {
    variable: string;
    label: string;
    description?: string;
  };
  cacheHygiene?: {
    strict?: boolean;
    forbiddenStaticMacros?: string[];
    allowDynamicInPreHistory?: string[];
  };
  sillytavern?: {
    characterId?: number;
    temperature?: number;
    top_p?: number;
    frequency_penalty?: number;
    presence_penalty?: number;
    openai_max_context?: number;
    openai_max_tokens?: number;
  };
  blocks: LayoutBlock[];
  _sourcePath?: string;
}

export interface NormalizedMind {
  id: string;
  name: string;
  description: string;
  order: number;
  enabled: boolean;
  bundle: MindBundle;
  extraVars: Record<string, string>;
  sourcePath: string;
}

export interface NormalizedModule {
  id: string;
  name: string;
  category: ModuleCategory;
  mode: ModuleMode;
  description: string;
  switchVar: string | null;
  defaultEnabled: boolean;
  order: number;
  cacheScope: CacheScope;
  hooks: ModuleHooks;
  extraVars: Record<string, string>;
  tags: string[];
  targets: { lumiverse: boolean; sillytavern: boolean };
  sourcePath: string;
}

export interface LumiverseSelectVariable {
  name: string;
  label: string;
  description?: string;
  type: 'select';
  defaultValue: string;
  options: Array<{ label: string; value: string }>;
}

export interface LumiverseSwitchVariable {
  name: string;
  label: string;
  description?: string;
  type: 'switch';
  defaultValue: 0 | 1;
}

export type LumiverseVariable = LumiverseSelectVariable | LumiverseSwitchVariable;

export interface LumiverseBlock {
  id: string;
  name: string;
  role: BlockRole;
  position: BlockPosition;
  depth: number;
  enabled: boolean;
  content: string;
  marker?: MarkerType;
  cacheScope: CacheScope;
  variables?: LumiverseVariable[];
}

export interface LumiversePreset {
  schemaVersion: 1;
  name: string;
  slug: string;
  version: string;
  author?: string;
  description?: string;
  metadata: {
    generatedBy: string;
    cacheHygiene: 'strict' | 'warn';
    resetVariablesCount: number;
    mindsCount: number;
    modulesCount: number;
  };
  blocks: LumiverseBlock[];
}

export interface SillyTavernPrompt {
  identifier: string;
  name: string;
  system_prompt: boolean;
  enabled: boolean;
  marker: boolean;
  role: BlockRole;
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
    cacheHygiene: 'strict' | 'warn';
    resetVariablesCount: number;
  };
}

export interface Diagnostic {
  level: 'error' | 'warning';
  code: string;
  message: string;
  source?: string;
}

export interface LoadedSources {
  layout: LayoutConfig;
  minds: MindDefinition[];
  modules: ModuleDefinition[];
}

export interface CompiledIR {
  layout: LayoutConfig;
  minds: NormalizedMind[];
  modules: NormalizedModule[];
  /** Sorted, deduplicated list of ALL runtime variables wiped in Block 00 */
  resetVariables: string[];
  /** UI control variables declared on Block 00 (never wiped by Block 00) */
  uiVariables: LumiverseVariable[];
  /** Mapping from layout module_loader block id to matched modules */
  moduleAssignments: Map<string, NormalizedModule[]>;
  /** Diagnostics produced during validation & cache hygiene checks */
  diagnostics: Diagnostic[];
}
