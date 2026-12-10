import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIR } from './ir.ts';
import { loadSources } from './loader.ts';
import { emitLumiverse } from './targets/lumiverse.ts';
import { emitSillyTavern } from './targets/sillytavern.ts';
import type {
  CompiledIR,
  Diagnostic,
  LumiversePreset,
  SillyTavernPreset,
} from './types.ts';

export type CompileTarget = 'all' | 'lumiverse' | 'sillytavern';

export interface CompileOptions {
  srcDir: string;
  schemaDir: string;
  outDir: string;
  target?: CompileTarget;
  checkOnly?: boolean;
}

export interface CompileResult {
  ok: boolean;
  ir: CompiledIR;
  diagnostics: Diagnostic[];
  lumiverse?: LumiversePreset;
  sillytavern?: SillyTavernPreset;
  writtenFiles: string[];
}

export function compilePreset(options: CompileOptions): CompileResult {
  const target = options.target ?? 'all';
  const sources = loadSources(options.srcDir);
  const ir = buildIR(sources, options.schemaDir);
  const errors = ir.diagnostics.filter((d) => d.level === 'error');

  if (errors.length > 0) {
    return {
      ok: false,
      ir,
      diagnostics: ir.diagnostics,
      writtenFiles: [],
    };
  }

  const lumiverse =
    target === 'all' || target === 'lumiverse' ? emitLumiverse(ir) : undefined;
  const sillytavern =
    target === 'all' || target === 'sillytavern' ? emitSillyTavern(ir) : undefined;

  const writtenFiles: string[] = [];
  if (!options.checkOnly) {
    fs.mkdirSync(options.outDir, { recursive: true });
    const slug = ir.layout.preset.slug;

    if (lumiverse) {
      const outPath = path.join(options.outDir, `${slug}.lumiverse.json`);
      fs.writeFileSync(outPath, `${JSON.stringify(lumiverse, null, 2)}\n`, 'utf8');
      writtenFiles.push(outPath);
    }

    if (sillytavern) {
      const outPath = path.join(options.outDir, `${slug}.sillytavern.json`);
      fs.writeFileSync(outPath, `${JSON.stringify(sillytavern, null, 2)}\n`, 'utf8');
      writtenFiles.push(outPath);
    }
  }

  return {
    ok: true,
    ir,
    diagnostics: ir.diagnostics,
    lumiverse,
    sillytavern,
    writtenFiles,
  };
}

function parseArgs(argv: string[]): {
  srcDir: string;
  schemaDir: string;
  outDir: string;
  target: CompileTarget;
  checkOnly: boolean;
  quiet: boolean;
} {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  let srcDir = path.join(rootDir, 'src');
  let schemaDir = path.join(rootDir, 'schema');
  let outDir = path.join(rootDir, 'dist');
  let target: CompileTarget = 'all';
  let checkOnly = false;
  let quiet = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === '--src' && argv[i + 1]) {
      srcDir = path.resolve(argv[++i]!);
    } else if (arg === '--schema' && argv[i + 1]) {
      schemaDir = path.resolve(argv[++i]!);
    } else if (arg === '--out' && argv[i + 1]) {
      outDir = path.resolve(argv[++i]!);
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
          '  --src <dir>       Source directory (default: ./src)',
          '  --schema <dir>    JSON Schema directory (default: ./schema)',
          '  --out <dir>       Output directory (default: ./dist)',
          '  --target <name>   Target: all | lumiverse | sillytavern (default: all)',
          '  --check           Validate sources & KV-cache hygiene without emitting files',
          '  --quiet           Suppress build summary output',
        ].join('\n'),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: "${arg}"`);
    }
  }

  return { srcDir, schemaDir, outDir, target, checkOnly, quiet };
}

function runCli(): void {
  const args = parseArgs(process.argv.slice(2));
  const result = compilePreset(args);

  for (const diag of result.diagnostics) {
    const prefix = diag.level === 'error' ? 'ERROR' : 'WARN';
    const src = diag.source ? ` (${path.relative(process.cwd(), diag.source)})` : '';
    const stream = diag.level === 'error' ? console.error : console.warn;
    stream(`[${prefix}][${diag.code}]${src}: ${diag.message}`);
  }

  if (!result.ok) {
    process.exitCode = 1;
    return;
  }

  if (!args.quiet) {
    const { ir, writtenFiles } = result;
    console.log(
      `Compiled "${ir.layout.preset.name}" v${ir.layout.preset.version} (${ir.minds.length} minds, ${ir.modules.length} modules, ${ir.resetVariables.length} Block-00 reset vars, ${ir.uiVariables.length} UI controls)`,
    );
    if (args.checkOnly) {
      console.log('Validation & KV-cache hygiene check passed (--check mode, no files written).');
    } else {
      for (const file of writtenFiles) {
        const size = fs.statSync(file).size;
        console.log(`  -> ${path.relative(process.cwd(), file)} (${size} bytes)`);
      }
    }
  }
}

const isMain =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  runCli();
}
