import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { compilePreset, type CompiledPreset, type PresetDefinition } from './engine.ts';
import { estimateTokens, type MinifyMode } from './minify.ts';
import { simulateLumiverseV1Turn } from './simulator.ts';
import { emitLumiverse } from './targets/lumiverse.ts';
import { emitSillyTavern } from './targets/sillytavern.ts';
import type { LumiverseV1Preset, SillyTavernPreset } from './types.ts';

export type BuildTarget = 'all' | 'lumiverse' | 'sillytavern';

export interface BuildOptions {
  preset: PresetDefinition;
  outDir: string;
  slug?: string;
  target?: BuildTarget;
  minify?: MinifyMode;
  checkOnly?: boolean;
}

export interface BuildResult {
  ok: boolean;
  compiled: CompiledPreset;
  lumiverse?: LumiverseV1Preset;
  sillytavern?: SillyTavernPreset;
  writtenFiles: string[];
}

export function buildPreset(options: BuildOptions): BuildResult {
  const target = options.target ?? 'all';
  const slug = options.slug ?? options.preset.slug;
  const compiled = compilePreset(options.preset, {
    ...(options.minify ? { minify: options.minify } : {}),
  });
  const errors = compiled.diagnostics.filter((d) => d.level === 'error');

  if (errors.length > 0) {
    return { ok: false, compiled, writtenFiles: [] };
  }

  const lumiverse =
    target === 'all' || target === 'lumiverse' ? emitLumiverse(compiled) : undefined;
  const sillytavern =
    target === 'all' || target === 'sillytavern'
      ? emitSillyTavern(compiled, options.preset)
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

  return { ok: true, compiled, lumiverse, sillytavern, writtenFiles };
}

async function runCli(): Promise<void> {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const argv = process.argv.slice(2);

  let entryPath = path.join(rootDir, 'src', 'sola', 'preset.ts');
  let outDir = path.join(rootDir, 'dist');
  let slug: string | undefined;
  let target: BuildTarget = 'all';
  let minify: MinifyMode | undefined;
  let checkOnly = false;
  let showStats = false;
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
    } else if (arg === '--minify') {
      const next = argv[i + 1];
      if (next === 'off' || next === 'safe' || next === 'aggressive') {
        minify = argv[++i]! as MinifyMode;
      } else {
        minify = 'safe';
      }
    } else if (arg === '--check') {
      checkOnly = true;
    } else if (arg === '--stats') {
      showStats = true;
    } else if (arg === '--quiet') {
      quiet = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Usage: node compiler/build.ts [options]',
          '',
          'Options:',
          '  --entry <path>          Preset entry module (default: ./src/sola/preset.ts)',
          '  --out <dir>             Output directory (default: ./dist)',
          '  --slug <name>           Output filename slug (defaults to preset.slug)',
          '  --target <name>         Target: all | lumiverse | sillytavern (default: all)',
          '  --minify [safe|aggressive|off]  Minify compiled block content',
          '  --stats                 Simulate default turn and print per-block token breakdown',
          '  --check                 Validate & audit without emitting files',
          '  --quiet                 Suppress summary output',
        ].join('\n'),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: "${arg}"`);
    }
  }

  const mod = (await import(pathToFileURL(entryPath).href)) as {
    default?: PresetDefinition;
  };
  const presetDef = mod.default;
  if (!presetDef) {
    throw new Error(`Entry module "${entryPath}" must default-export a PresetDefinition.`);
  }

  const result = buildPreset({
    preset: presetDef,
    outDir,
    slug,
    target,
    minify,
    checkOnly,
  });

  for (const diag of result.compiled.diagnostics) {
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
    const { preset, stats } = result.compiled;
    const saved =
      stats.rawChars > stats.minifiedChars
        ? `, minified ${stats.rawChars.toLocaleString()} -> ${stats.minifiedChars.toLocaleString()} chars (-${Math.round(((stats.rawChars - stats.minifiedChars) / stats.rawChars) * 100)}%)`
        : '';
    const regexNote =
      stats.regexScriptsCount > 0 ? `, ${stats.regexScriptsCount} regex scripts` : '';
    console.log(
      `Compiled "${preset.name}" (${stats.blocksCount} blocks, ${stats.uiVariablesCount} UI vars, ${stats.resetVariablesCount} reset vars${regexNote}${saved})`,
    );
    for (const file of result.writtenFiles) {
      const size = fs.statSync(file).size;
      console.log(`  -> ${path.relative(process.cwd(), file)} (${size.toLocaleString()} bytes)`);
    }

    if (showStats) {
      const sim = simulateLumiverseV1Turn(
        preset,
        {},
        {
          chatVars: new Map(),
          builtins: { user: 'User', char: 'Char' },
          rollFn: () => '14',
          randomFn: (c) => c[0] ?? '',
        },
      );
      const totalChars = sim.messages.reduce((s, m) => s + m.content.length, 0);
      console.log(
        `\nDefault rendered turn: ${totalChars.toLocaleString()} chars (~${estimateTokens(
          'x'.repeat(totalChars),
        ).toLocaleString()} tokens) across ${sim.messages.length} emitted blocks:`,
      );
      for (const m of sim.messages) {
        console.log(
          `  [${m.position.padEnd(12)}] ${String(m.content.length).padStart(6)} chars (~${String(estimateTokens(m.content)).padStart(5)} tok)  ${m.name ?? m.id}`,
        );
      }
    }
  }
}

const isMain =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  await runCli();
}
