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
