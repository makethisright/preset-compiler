import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import {
  HOOK_BUCKET_KEYS,
  MIND_BUNDLE_KEYS,
  type LayoutConfig,
  type LoadedSources,
  type MindDefinition,
  type ModuleCategory,
  type ModuleDefinition,
} from './types.ts';

const SUPPORTED_EXTS = new Set(['.yaml', '.yml', '.json', '.md']);

function parseMarkdownWithFrontmatter(
  raw: string,
  filePath: string,
): { frontmatter: Record<string, unknown>; sections: Record<string, string> } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(
      `Markdown source "${filePath}" must begin with YAML frontmatter delimited by ---`,
    );
  }
  const frontmatterRaw = match[1] ?? '';
  const body = match[2] ?? '';
  const parsedFm = YAML.parse(frontmatterRaw);
  if (!parsedFm || typeof parsedFm !== 'object' || Array.isArray(parsedFm)) {
    throw new Error(`Invalid YAML frontmatter object in "${filePath}"`);
  }

  const sections: Record<string, string> = {};
  const lines = body.split(/\r?\n/);
  let currentKey: string | null = null;
  let buffer: string[] = [];

  const flush = () => {
    if (currentKey !== null) {
      const content = buffer.join('\n').trim();
      if (content.length > 0) {
        sections[currentKey] = content;
      }
    }
  };

  for (const line of lines) {
    const heading = line.match(/^##\s+([a-zA-Z0-9_]+)\s*$/);
    if (heading) {
      flush();
      currentKey = heading[1]!.trim();
      buffer = [];
    } else if (currentKey !== null) {
      buffer.push(line);
    }
  }
  flush();

  return { frontmatter: parsedFm as Record<string, unknown>, sections };
}

function parseStructuredFile(filePath: string, kind: 'mind' | 'module' | 'layout'): unknown {
  const raw = fs.readFileSync(filePath, 'utf8');
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.json') {
    return JSON.parse(raw);
  }
  if (ext === '.yaml' || ext === '.yml') {
    return YAML.parse(raw);
  }
  if (ext === '.md') {
    if (kind === 'layout') {
      throw new Error(`Layout file "${filePath}" cannot be Markdown; use YAML or JSON.`);
    }
    const { frontmatter, sections } = parseMarkdownWithFrontmatter(raw, filePath);

    if (kind === 'mind') {
      const existingBundle =
        frontmatter.bundle && typeof frontmatter.bundle === 'object'
          ? { ...(frontmatter.bundle as Record<string, unknown>) }
          : {};
      const existingExtra =
        frontmatter.extraVars && typeof frontmatter.extraVars === 'object'
          ? { ...(frontmatter.extraVars as Record<string, unknown>) }
          : {};

      const bundleKeySet = new Set<string>(MIND_BUNDLE_KEYS);
      for (const [key, value] of Object.entries(sections)) {
        if (bundleKeySet.has(key)) {
          existingBundle[key] = value;
        } else {
          existingExtra[key] = value;
        }
      }

      const result: Record<string, unknown> = {
        ...frontmatter,
        bundle: existingBundle,
      };
      if (Object.keys(existingExtra).length > 0) {
        result.extraVars = existingExtra;
      }
      return result;
    }

    if (kind === 'module') {
      const existingHooks =
        frontmatter.hooks && typeof frontmatter.hooks === 'object'
          ? { ...(frontmatter.hooks as Record<string, unknown>) }
          : {};
      const existingExtra =
        frontmatter.extraVars && typeof frontmatter.extraVars === 'object'
          ? { ...(frontmatter.extraVars as Record<string, unknown>) }
          : {};

      const hookKeySet = new Set<string>(HOOK_BUCKET_KEYS);
      for (const [key, value] of Object.entries(sections)) {
        if (hookKeySet.has(key)) {
          existingHooks[key] = value;
        } else {
          existingExtra[key] = value;
        }
      }

      const result: Record<string, unknown> = {
        ...frontmatter,
        hooks: existingHooks,
      };
      if (Object.keys(existingExtra).length > 0) {
        result.extraVars = existingExtra;
      }
      return result;
    }
  }

  throw new Error(`Unsupported file extension "${ext}" for "${filePath}"`);
}

function listSourceFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...listSourceFiles(full));
    } else if (entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files.sort();
}

export function loadSources(srcDir: string): LoadedSources {
  const layoutCandidates = ['layout.yaml', 'layout.yml', 'layout.json']
    .map((f) => path.join(srcDir, f))
    .filter((f) => fs.existsSync(f));

  if (layoutCandidates.length === 0) {
    throw new Error(`Missing layout file in "${srcDir}" (expected layout.yaml, layout.yml, or layout.json)`);
  }

  const layoutPath = layoutCandidates[0]!;
  const layout = parseStructuredFile(layoutPath, 'layout') as LayoutConfig;
  layout._sourcePath = layoutPath;

  const mindsDir = path.join(srcDir, 'minds');
  const mindFiles = listSourceFiles(mindsDir);
  const minds: MindDefinition[] = mindFiles.map((filePath) => {
    const parsed = parseStructuredFile(filePath, 'mind') as MindDefinition;
    parsed._sourcePath = filePath;
    return parsed;
  });

  const modulesDir = path.join(srcDir, 'modules');
  const moduleFiles = listSourceFiles(modulesDir);
  const modules: ModuleDefinition[] = moduleFiles.map((filePath) => {
    const parsed = parseStructuredFile(filePath, 'module') as ModuleDefinition;
    parsed._sourcePath = filePath;
    // Note directory category for semantic consistency check in validator
    const rel = path.relative(modulesDir, filePath);
    const parentDir = rel.split(path.sep)[0];
    if (!parsed.category && parentDir) {
      parsed.category = parentDir as ModuleCategory;
    }
    return parsed;
  });

  return { layout, minds, modules };
}
