import fs from 'node:fs';
import path from 'node:path';
import Ajv2020Import, { type ErrorObject } from 'ajv/dist/2020.js';
import {
  HOOK_BUCKET_KEYS,
  MIND_BUNDLE_KEYS,
  type Diagnostic,
  type LayoutConfig,
  type LoadedSources,
  type MindDefinition,
  type ModuleDefinition,
} from './types.ts';

// Handle ESM/CJS interop cleanly for Ajv2020 under NodeNext
const Ajv2020 = (
  'default' in Ajv2020Import ? Ajv2020Import.default : Ajv2020Import
) as unknown as typeof Ajv2020Import.default;

function stripInternalFields<T extends { _sourcePath?: string }>(obj: T): Omit<T, '_sourcePath'> {
  const clone = { ...obj };
  delete clone._sourcePath;
  return clone;
}

function formatAjvErrors(errors: ErrorObject[] | null | undefined, source: string): Diagnostic[] {
  if (!errors) return [];
  return errors.map((err) => {
    const loc = err.instancePath ? err.instancePath : '/';
    const extra = err.params ? ` (${JSON.stringify(err.params)})` : '';
    return {
      level: 'error' as const,
      code: 'SCHEMA_VALIDATION',
      source,
      message: `Schema violation at "${loc}": ${err.message ?? 'invalid value'}${extra}`,
    };
  });
}

export function validateSources(sources: LoadedSources, schemaDir: string): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];

  const ajv = new Ajv2020({ allErrors: true, strict: false });

  const mindSchema = JSON.parse(
    fs.readFileSync(path.join(schemaDir, 'mind.schema.json'), 'utf8'),
  );
  const moduleSchema = JSON.parse(
    fs.readFileSync(path.join(schemaDir, 'module.schema.json'), 'utf8'),
  );
  const layoutSchema = JSON.parse(
    fs.readFileSync(path.join(schemaDir, 'layout.schema.json'), 'utf8'),
  );

  const validateMind = ajv.compile(mindSchema);
  const validateModule = ajv.compile(moduleSchema);
  const validateLayout = ajv.compile(layoutSchema);

  // 1. Validate layout.yaml against layout.schema.json
  const layoutSource = sources.layout._sourcePath ?? 'layout.yaml';
  if (!validateLayout(stripInternalFields(sources.layout))) {
    diagnostics.push(...formatAjvErrors(validateLayout.errors, layoutSource));
  }

  // 2. Validate every Mind against mind.schema.json
  for (const mind of sources.minds) {
    const src = mind._sourcePath ?? mind.id ?? '<unknown mind>';
    if (!validateMind(stripInternalFields(mind))) {
      diagnostics.push(...formatAjvErrors(validateMind.errors, src));
    }
  }

  // 3. Validate every Module against module.schema.json
  for (const mod of sources.modules) {
    const src = mod._sourcePath ?? mod.id ?? '<unknown module>';
    if (!validateModule(stripInternalFields(mod))) {
      diagnostics.push(...formatAjvErrors(validateModule.errors, src));
    }
  }

  // Stop before semantic cross-checks if structural schema failed
  if (diagnostics.some((d) => d.level === 'error')) {
    return diagnostics;
  }

  // 4. Semantic cross-checks
  validateSemantics(sources.layout, sources.minds, sources.modules, diagnostics);

  return diagnostics;
}

function validateSemantics(
  layout: LayoutConfig,
  minds: MindDefinition[],
  modules: ModuleDefinition[],
  diagnostics: Diagnostic[],
): void {
  const layoutSource = layout._sourcePath ?? 'layout.yaml';

  // Unique Mind IDs & default mind check
  const enabledMindIds = new Set<string>();
  const allMindIds = new Set<string>();
  for (const mind of minds) {
    if (allMindIds.has(mind.id)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_MIND_ID',
        source: mind._sourcePath,
        message: `Duplicate mind id "${mind.id}".`,
      });
    }
    allMindIds.add(mind.id);
    if (mind.enabled !== false) {
      enabledMindIds.add(mind.id);
    }
  }

  if (enabledMindIds.size === 0) {
    diagnostics.push({
      level: 'error',
      code: 'NO_ENABLED_MINDS',
      source: layoutSource,
      message: 'At least one enabled Mind must be defined in src/minds/.',
    });
  } else if (!enabledMindIds.has(layout.defaults.mind)) {
    diagnostics.push({
      level: 'error',
      code: 'INVALID_DEFAULT_MIND',
      source: layoutSource,
      message: `layout.defaults.mind "${layout.defaults.mind}" does not match any enabled Mind (${[...enabledMindIds].join(', ')}).`,
    });
  }

  // Unique Module IDs, switch variable collisions, directory category alignment
  const moduleIds = new Set<string>();
  const uiVarNames = new Set<string>([layout.mindSelector.variable]);
  const reservedRuntimeVars = new Set<string>(MIND_BUNDLE_KEYS);

  for (const mod of modules) {
    if (moduleIds.has(mod.id)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_MODULE_ID',
        source: mod._sourcePath,
        message: `Duplicate module id "${mod.id}".`,
      });
    }
    moduleIds.add(mod.id);

    // Directory consistency check if loaded from src/modules/<cat>/
    if (mod._sourcePath) {
      const parentDir = path.basename(path.dirname(mod._sourcePath));
      if (['core', 'prose', 'world', 'patches'].includes(parentDir) && parentDir !== mod.category) {
        diagnostics.push({
          level: 'error',
          code: 'CATEGORY_DIR_MISMATCH',
          source: mod._sourcePath,
          message: `Module "${mod.id}" declares category "${mod.category}" but lives in directory "${parentDir}/".`,
        });
      }
    }

    if (mod.mode === 'optional') {
      const sw = mod.switchVar ?? `sw_${mod.id}`;
      if (uiVarNames.has(sw)) {
        diagnostics.push({
          level: 'error',
          code: 'DUPLICATE_SWITCH_VAR',
          source: mod._sourcePath,
          message: `Switch variable "${sw}" on module "${mod.id}" collides with another UI variable.`,
        });
      }
      if (reservedRuntimeVars.has(sw)) {
        diagnostics.push({
          level: 'error',
          code: 'SWITCH_VAR_COLLISION',
          source: mod._sourcePath,
          message: `Switch variable "${sw}" collides with reserved Mind runtime variable.`,
        });
      }
      uiVarNames.add(sw);
    }

    if (mod.mode === 'core' && mod.hooks.opt) {
      diagnostics.push({
        level: 'warning',
        code: 'CORE_MODULE_USES_OPT',
        source: mod._sourcePath,
        message: `Core module "${mod.id}" defines hooks.opt; prefer hooks.core for always-on core modules.`,
      });
    }

    // Check extraVars do not collide with UI variables
    if (mod.extraVars) {
      for (const extraName of Object.keys(mod.extraVars)) {
        if (uiVarNames.has(extraName)) {
          diagnostics.push({
            level: 'error',
            code: 'RUNTIME_UI_VAR_COLLISION',
            source: mod._sourcePath,
            message: `Module "${mod.id}" extraVar "${extraName}" collides with a UI control variable (would be wiped by Block 00).`,
          });
        }
      }
    }
  }

  // Block layout invariants
  const blockIds = new Set<string>();
  const stateResetBlocks = layout.blocks.filter((b) => b.kind === 'state_reset');
  if (stateResetBlocks.length !== 1) {
    diagnostics.push({
      level: 'error',
      code: 'STATE_RESET_REQUIRED',
      source: layoutSource,
      message: `Layout must contain exactly one "state_reset" block (found ${stateResetBlocks.length}).`,
    });
  } else {
    const first = layout.blocks[0];
    const reset = stateResetBlocks[0]!;
    if (first?.id !== reset.id) {
      diagnostics.push({
        level: 'error',
        code: 'STATE_RESET_NOT_FIRST',
        source: layoutSource,
        message: `Block 00 ("${reset.id}") must be the very first block in layout.blocks so stale variables are wiped before any loader runs.`,
      });
    }
    if (reset.position !== 'pre_history' || (reset.depth ?? 0) !== 0 || reset.enabled === false) {
      diagnostics.push({
        level: 'error',
        code: 'STATE_RESET_INVALID_PLACEMENT',
        source: layoutSource,
        message: `Block 00 ("${reset.id}") must have position="pre_history", depth=0, and enabled=true.`,
      });
    }
  }

  const validMindKeys = new Set<string>(MIND_BUNDLE_KEYS);
  const validBuckets = new Set<string>(HOOK_BUCKET_KEYS);

  for (const block of layout.blocks) {
    if (blockIds.has(block.id)) {
      diagnostics.push({
        level: 'error',
        code: 'DUPLICATE_BLOCK_ID',
        source: layoutSource,
        message: `Duplicate layout block id "${block.id}".`,
      });
    }
    blockIds.add(block.id);

    if (block.kind === 'marker' && !block.markerType) {
      diagnostics.push({
        level: 'error',
        code: 'MARKER_MISSING_TYPE',
        source: layoutSource,
        message: `Marker block "${block.id}" must specify markerType.`,
      });
    }

    if ((block.kind === 'assembly' || block.kind === 'custom') && !block.template) {
      diagnostics.push({
        level: 'error',
        code: 'TEMPLATE_REQUIRED',
        source: layoutSource,
        message: `Block "${block.id}" (kind="${block.kind}") must provide a template.`,
      });
    }

    // Validate compiler directives inside templates: {{@mind:<key>}} and {{@bucket:<name>}}
    if (block.template) {
      for (const m of block.template.matchAll(/\{\{@([a-z]+):([a-z0-9_]+)\}\}/g)) {
        const directive = m[1]!;
        const arg = m[2]!;
        if (directive === 'mind' && !validMindKeys.has(arg)) {
          diagnostics.push({
            level: 'error',
            code: 'UNKNOWN_MIND_DIRECTIVE',
            source: layoutSource,
            message: `Unknown Mind bundle key "${arg}" in directive "{{@mind:${arg}}}" inside block "${block.id}".`,
          });
        } else if (directive === 'bucket' && !validBuckets.has(arg)) {
          diagnostics.push({
            level: 'error',
            code: 'UNKNOWN_BUCKET_DIRECTIVE',
            source: layoutSource,
            message: `Unknown hook bucket "${arg}" in directive "{{@bucket:${arg}}}" inside block "${block.id}".`,
          });
        } else if (directive !== 'mind' && directive !== 'bucket') {
          diagnostics.push({
            level: 'error',
            code: 'UNKNOWN_TEMPLATE_DIRECTIVE',
            source: layoutSource,
            message: `Unknown compiler directive "{{@${directive}:${arg}}}" inside block "${block.id}".`,
          });
        }
      }
    }
  }
}
