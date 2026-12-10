import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assembleModularPreset, type AssembledPreset } from './assemble.ts';
import type { ModularPresetDefinition } from './sola-types.ts';
import { emitSillyTavernFromSola } from './targets/sillytavern-sola.ts';
import type { SillyTavernPreset } from './types.ts';

export type SolaBuildTarget = 'all' | 'lumiverse' | 'sillytavern';

export interface BuildSolaOptions {
  preset: ModularPresetDefinition;
  outDir: string;
  slug?: string;
  target?: SolaBuildTarget;
  checkOnly?: boolean;
}

export interface BuildSolaResult {
  ok: boolean;
  assembled: AssembledPreset;
  sillytavern?: SillyTavernPreset;
  writtenFiles: string[];
}

export function buildModularPreset(options: BuildSolaOptions): BuildSolaResult {
  const target = options.target ?? 'all';
  const slug = options.slug ?? 'sola-v5.1-flame-lumi';
  const assembled = assembleModularPreset(options.preset);
  const errors = assembled.diagnostics.filter((d) => d.level === 'error');

  if (errors.length > 0) {
    return { ok: false, assembled, writtenFiles: [] };
  }

  const sillytavern =
    target === 'all' || target === 'sillytavern'
      ? emitSillyTavernFromSola(assembled, options.preset)
      : undefined;

  const writtenFiles: string[] = [];
  if (!options.checkOnly) {
    fs.mkdirSync(options.outDir, { recursive: true });
    if (target === 'all' || target === 'lumiverse') {
      const p = path.join(options.outDir, `${slug}.lumiverse.json`);
      fs.writeFileSync(p, `${JSON.stringify(assembled.preset, null, 2)}\n`, 'utf8');
      writtenFiles.push(p);
    }
    if (sillytavern) {
      const p = path.join(options.outDir, `${slug}.sillytavern.json`);
      fs.writeFileSync(p, `${JSON.stringify(sillytavern, null, 2)}\n`, 'utf8');
      writtenFiles.push(p);
    }
  }

  return { ok: true, assembled, sillytavern, writtenFiles };
}

async function runCli(): Promise<void> {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const argv = process.argv.slice(2);

  let entryPath = path.join(rootDir, 'src', 'sola', 'preset.ts');
  let outDir = path.join(rootDir, 'dist');
  let slug = 'sola-v5.1-flame-lumi';
  let target: SolaBuildTarget = 'all';
  let checkOnly = false;
  let quiet = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === '--entry' && argv[i + 1]) {
      entryPath = path.resolve(argv[++i]!);
    } else if (arg === '--out' && argv[i + 1]) {
      outDir = path.resolve(argv[++i]!);
    } else if (arg === '--slug' && argv[i + 1]) {
      slug = argv[++i]!;
    } else if (arg === '--target' && argv[i + 1]) {
      const t = argv[++i]!;
      if (t !== 'all' && t !== 'lumiverse' && t !== 'sillytavern') {
        throw new Error(`Invalid --target "${t}"`);
      }
      target = t;
    } else if (arg === '--check') {
      checkOnly = true;
    } else if (arg === '--quiet') {
      quiet = true;
    }
  }

  const mod = (await import(pathToFileURL(entryPath).href)) as {
    default?: ModularPresetDefinition;
    solaV51Preset?: ModularPresetDefinition;
  };
  const presetDef = mod.default ?? mod.solaV51Preset;
  if (!presetDef) {
    throw new Error(`Entry module "${entryPath}" must export a ModularPresetDefinition as default.`);
  }

  const result = buildModularPreset({
    preset: presetDef,
    outDir,
    slug,
    target,
    checkOnly,
  });

  for (const diag of result.assembled.diagnostics) {
    const prefix = diag.level === 'error' ? 'ERROR' : 'WARN';
    const src = diag.source ? ` (${diag.source})` : '';
    const stream = diag.level === 'error' ? console.error : console.warn;
    stream(`[${prefix}][${diag.code}]${src}: ${diag.message}`);
  }

  if (!result.ok) {
    process.exitCode = 1;
    return;
  }

  if (!quiet) {
    const { preset, context } = result.assembled;
    const totalUiVars = Object.values(preset.promptVariables).reduce(
      (sum, bag) => sum + Object.keys(bag).length,
      0,
    );
    console.log(
      `Compiled "${preset.name}" (schemaVersion=${preset.schemaVersion}): ` +
        `${preset.blocks.length} blocks, ${presetDef.minds.length} minds, ` +
        `${presetDef.trackers.length} trackers, ${presetDef.addons.length} addons, ` +
        `${presetDef.extensions.length} extensions, ${context.resetVars.length} Block-00 reset vars, ` +
        `${totalUiVars} UI variables`,
    );
    for (const file of result.writtenFiles) {
      const size = fs.statSync(file).size;
      console.log(`  -> ${path.relative(process.cwd(), file)} (${size} bytes)`);
    }
  }
}

const isMain =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  await runCli();
}
