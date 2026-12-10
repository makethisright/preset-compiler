import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assembleModularPreset, type AssembledPreset } from './assemble.ts';
import { emitLumiverse } from './targets/lumiverse.ts';
import { emitSillyTavern } from './targets/sillytavern.ts';
import type {
  LumiverseV1Preset,
  ModularPresetDefinition,
  SillyTavernPreset,
} from './types.ts';

export type BuildTarget = 'all' | 'lumiverse' | 'sillytavern';

export interface BuildOptions {
  preset: ModularPresetDefinition;
  outDir: string;
  slug?: string;
  target?: BuildTarget;
  checkOnly?: boolean;
}

export interface BuildResult {
  ok: boolean;
  assembled: AssembledPreset;
  lumiverse?: LumiverseV1Preset;
  sillytavern?: SillyTavernPreset;
  writtenFiles: string[];
}

export function buildPreset(options: BuildOptions): BuildResult {
  const target = options.target ?? 'all';
  const slug = options.slug ?? options.preset.slug ?? 'preset';
  const assembled = assembleModularPreset(options.preset);
  const errors = assembled.diagnostics.filter((d) => d.level === 'error');

  if (errors.length > 0) {
    return { ok: false, assembled, writtenFiles: [] };
  }

  const lumiverse =
    target === 'all' || target === 'lumiverse' ? emitLumiverse(assembled) : undefined;
  const sillytavern =
    target === 'all' || target === 'sillytavern'
      ? emitSillyTavern(assembled, options.preset)
      : undefined;

  const writtenFiles: string[] = [];
  if (!options.checkOnly) {
    fs.mkdirSync(options.outDir, { recursive: true });
    if (lumiverse) {
      const p = path.join(options.outDir, `${slug}.lumiverse.json`);
      fs.writeFileSync(p, `${JSON.stringify(lumiverse, null, 2)}\n`, 'utf8');
      writtenFiles.push(p);
    }
    if (sillytavern) {
      const p = path.join(options.outDir, `${slug}.sillytavern.json`);
      fs.writeFileSync(p, `${JSON.stringify(sillytavern, null, 2)}\n`, 'utf8');
      writtenFiles.push(p);
    }
  }

  return { ok: true, assembled, lumiverse, sillytavern, writtenFiles };
}

async function runCli(): Promise<void> {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const argv = process.argv.slice(2);

  let entryPath = path.join(rootDir, 'src', 'sola', 'preset.ts');
  let outDir = path.join(rootDir, 'dist');
  let slug: string | undefined;
  let target: BuildTarget = 'all';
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
        throw new Error(`Invalid --target "${t}" (expected all | lumiverse | sillytavern)`);
      }
      target = t;
    } else if (arg === '--check') {
      checkOnly = true;
    } else if (arg === '--quiet') {
      quiet = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Usage: node compiler/build.ts [options]',
          '',
          'Options:',
          '  --entry <path>    Preset entry module (default: ./src/sola/preset.ts)',
          '  --out <dir>       Output directory (default: ./dist)',
          '  --slug <name>     Output filename slug (defaults to preset.slug)',
          '  --target <name>   Target: all | lumiverse | sillytavern (default: all)',
          '  --check           Validate & audit without emitting files',
          '  --quiet           Suppress summary output',
        ].join('\n'),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: "${arg}"`);
    }
  }

  const mod = (await import(pathToFileURL(entryPath).href)) as {
    default?: ModularPresetDefinition;
  };
  const presetDef = mod.default;
  if (!presetDef) {
    throw new Error(`Entry module "${entryPath}" must default-export a ModularPresetDefinition.`);
  }

  const result = buildPreset({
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
