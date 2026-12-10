import type { LumiverseV1Preset } from './sola-types.ts';
import type { LumiversePreset, SillyTavernPreset } from './types.ts';

export interface RuntimeContext {
  /** Persistent chat variable bag (survives across turns unless wiped by Block 00) */
  chatVars: Map<string, string>;
  /** Built-in substitution values for turn simulation */
  builtins?: Record<string, string>;
  /** Optional deterministic dice roller for {{roll::...}} */
  rollFn?: (spec: string) => string;
  /** Optional deterministic picker for {{random::...}} */
  randomFn?: (choices: string[]) => string;
}

export interface RenderedMessage {
  id: string;
  name?: string;
  role: string;
  position: string;
  content: string;
}

export interface TurnSimulationResult {
  messages: RenderedMessage[];
  preHistoryPrefix: string;
  postHistoryTail: string;
  inHistoryBlocks: RenderedMessage[];
}

function findMatchingClose(text: string, startIdx: number): number {
  let depth = 0;
  for (let i = startIdx; i < text.length - 1; i++) {
    if (text[i] === '{' && text[i + 1] === '{') {
      depth++;
      i++;
    } else if (text[i] === '}' && text[i + 1] === '}') {
      depth--;
      if (depth === 0) return i;
      i++;
    }
  }
  return -1;
}

function isIfOpenAt(text: string, idx: number): boolean {
  return text.startsWith('{{if::', idx) || text.startsWith('{{if ', idx);
}

/**
 * Finds the matching top-level {{else}} (if any) and {{/if}} for an {{if}} block.
 */
function findIfBranches(
  text: string,
  bodyStartIdx: number,
): { elseIdx: number; endIfIdx: number } {
  let depth = 1;
  let elseIdx = -1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (isIfOpenAt(text, i)) {
      depth++;
      i += 4;
    } else if (text.startsWith('{{else}}', i) && depth === 1 && elseIdx === -1) {
      elseIdx = i;
      i += 7;
    } else if (text.startsWith('{{/if}}', i)) {
      depth--;
      if (depth === 0) return { elseIdx, endIfIdx: i };
      i += 6;
    }
  }
  return { elseIdx: -1, endIfIdx: -1 };
}

/**
 * Finds the matching {{/setvar}} for a block-form {{setvar::name}}...{{/setvar}}.
 */
function findMatchingEndSetVar(text: string, bodyStartIdx: number): number {
  let depth = 1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith('{{setvar::', i)) {
      const close = findMatchingClose(text, i);
      if (close !== -1) {
        const inner = text.slice(i + 10, close);
        // Only increment depth for nested block-form setvar (no :: separator inside)
        if (!inner.includes('::')) {
          depth++;
        }
        i = close + 1;
      }
    } else if (text.startsWith('{{/setvar}}', i)) {
      depth--;
      if (depth === 0) return i;
      i += 10;
    }
  }
  return -1;
}

function isTruthy(val: string): boolean {
  const t = val.trim();
  return t.length > 0 && t !== '0' && t !== 'false';
}

function evaluateCondition(rawCond: string, uiVars: Map<string, string>, ctx: RuntimeContext): boolean {
  const trimmedRaw = rawCond.trim();
  if (trimmedRaw.startsWith('!')) {
    const innerEval = evaluateMacros(trimmedRaw.slice(1), uiVars, ctx);
    return !isTruthy(innerEval);
  }
  const cond = evaluateMacros(trimmedRaw, uiVars, ctx).trim();
  if (cond.includes('==')) {
    const idx = cond.indexOf('==');
    const lhs = cond.slice(0, idx).trim();
    const rhs = cond.slice(idx + 2).trim();
    return lhs === rhs;
  }
  if (cond.includes('!=')) {
    const idx = cond.indexOf('!=');
    const lhs = cond.slice(0, idx).trim();
    const rhs = cond.slice(idx + 2).trim();
    return lhs !== rhs;
  }
  return isTruthy(cond);
}

/**
 * Evaluates Lumiverse / Sola V5.1 / SillyTavern macro templates with full nesting:
 * - {{// comment}}
 * - {{if::cond}}...{{else}}...{{/if}} and {{if cond}}...{{else}}...{{/if}} and {{if !cond}}
 * - {{setvar::name::value}} and block-form {{setvar::name}}...{{/setvar}}
 * - {{getvar::name}}, {{var::name}}, {{len::expr}}
 * - {{roll::spec}}, {{random::a::b::...}}
 * - {{trim}}
 * - Builtins ({{user}}, {{char}}, {{persona}}, {{description}}, ...)
 */
export function evaluateMacros(
  input: string,
  uiVars: Map<string, string>,
  ctx: RuntimeContext,
): string {
  const out: string[] = [];
  let i = 0;

  while (i < input.length) {
    const openIdx = input.indexOf('{{', i);
    if (openIdx === -1) {
      out.push(input.slice(i));
      break;
    }

    if (openIdx > i) {
      out.push(input.slice(i, openIdx));
    }

    const closeIdx = findMatchingClose(input, openIdx);
    if (closeIdx === -1) {
      out.push(input.slice(openIdx));
      break;
    }

    const inner = input.slice(openIdx + 2, closeIdx);
    const afterClose = closeIdx + 2;

    // 1. Comments: {{// ...}}
    if (inner.startsWith('//')) {
      i = afterClose;
      continue;
    }

    // 2. Conditionals: {{if::...}} or {{if ...}}
    if (inner.startsWith('if::') || inner.startsWith('if ')) {
      const { elseIdx, endIfIdx } = findIfBranches(input, afterClose);
      if (endIfIdx === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }

      const rawCond = inner.startsWith('if::') ? inner.slice(4) : inner.slice(3);
      const truthy = evaluateCondition(rawCond, uiVars, ctx);
      const trueBody = elseIdx !== -1 ? input.slice(afterClose, elseIdx) : input.slice(afterClose, endIfIdx);
      const falseBody = elseIdx !== -1 ? input.slice(elseIdx + '{{else}}'.length, endIfIdx) : '';

      const chosen = truthy ? trueBody : falseBody;
      if (chosen.length > 0) {
        out.push(evaluateMacros(chosen, uiVars, ctx));
      }
      i = endIfIdx + '{{/if}}'.length;
      continue;
    }

    // 3. Variable setters: inline {{setvar::name::val}}, {{setchatvar::name::val}}, OR block {{setvar::name}}...{{/setvar}}
    if (inner.startsWith('setvar::') || inner.startsWith('setchatvar::')) {
      const prefixLen = inner.startsWith('setchatvar::') ? 'setchatvar::'.length : 'setvar::'.length;
      const rest = inner.slice(prefixLen);
      const sepIdx = rest.indexOf('::');
      if (sepIdx !== -1) {
        const name = rest.slice(0, sepIdx).trim();
        const rawVal = rest.slice(sepIdx + 2);
        const resolved = evaluateMacros(rawVal, uiVars, ctx);
        ctx.chatVars.set(name, resolved);
        i = afterClose;
        continue;
      }

      // Block form: {{setvar::name}}...{{/setvar}}
      const name = rest.trim();
      const endSetIdx = findMatchingEndSetVar(input, afterClose);
      if (endSetIdx !== -1) {
        const rawBody = input.slice(afterClose, endSetIdx);
        const resolved = evaluateMacros(rawBody, uiVars, ctx);
        ctx.chatVars.set(name, resolved);
        i = endSetIdx + '{{/setvar}}'.length;
        continue;
      }
      i = afterClose;
      continue;
    }

    // 4. {{getvar::name}}
    if (inner.startsWith('getvar::')) {
      const name = inner.slice('getvar::'.length).trim();
      out.push(ctx.chatVars.get(name) ?? '');
      i = afterClose;
      continue;
    }

    // 5. {{var::name}}
    if (inner.startsWith('var::')) {
      const name = inner.slice('var::'.length).trim();
      out.push(uiVars.get(name) ?? ctx.chatVars.get(name) ?? '');
      i = afterClose;
      continue;
    }

    // 6. {{len::expr}}
    if (inner.startsWith('len::')) {
      const val = evaluateMacros(inner.slice('len::'.length), uiVars, ctx);
      out.push(String(val.length));
      i = afterClose;
      continue;
    }

    // 7. {{roll::spec}}
    if (inner.startsWith('roll::')) {
      const spec = inner.slice('roll::'.length).trim();
      out.push(ctx.rollFn ? ctx.rollFn(spec) : '14');
      i = afterClose;
      continue;
    }

    // 8. {{random::a::b::...}}
    if (inner.startsWith('random::')) {
      const choices = inner.slice('random::'.length).split('::');
      out.push(ctx.randomFn ? ctx.randomFn(choices) : (choices[0] ?? ''));
      i = afterClose;
      continue;
    }

    // 9. {{trim}}
    if (inner.trim() === 'trim') {
      out.push('{{trim}}');
      i = afterClose;
      continue;
    }

    // 10. Builtins
    const trimmedKey = inner.trim();
    if (ctx.builtins && trimmedKey in ctx.builtins) {
      out.push(ctx.builtins[trimmedKey]!);
      i = afterClose;
      continue;
    }

    // Preserve unknown macro verbatim
    out.push(input.slice(openIdx, afterClose));
    i = afterClose;
  }

  return out.join('').replace(/[ \t\r\n]*\{\{trim\}\}[ \t\r\n]*/g, '');
}

/**
 * Simulates a full Lumiverse v1 preset (such as Sola V5.1 Flame Lumi) across a turn.
 */
export function simulateLumiverseV1Turn(
  preset: LumiverseV1Preset,
  uiOverrides: Record<string, string | number>,
  ctx: RuntimeContext,
): TurnSimulationResult {
  const uiVars = new Map<string, string>();
  for (const bag of Object.values(preset.promptVariables ?? {})) {
    for (const [k, v] of Object.entries(bag)) {
      uiVars.set(k, String(v));
    }
  }
  for (const block of preset.blocks) {
    for (const v of block.variables ?? []) {
      if (!uiVars.has(v.name)) {
        uiVars.set(v.name, String(v.defaultValue));
      }
    }
  }
  for (const [k, v] of Object.entries(uiOverrides)) {
    uiVars.set(k, String(v));
  }

  const messages: RenderedMessage[] = [];
  const preParts: string[] = [];
  const postParts: string[] = [];
  const inHistoryBlocks: RenderedMessage[] = [];

  for (const block of preset.blocks) {
    if (!block.enabled) continue;
    // Non-category markers (chat_history, world_info_after) hold no macro content
    if (block.marker && block.marker !== 'category') continue;

    const rendered = evaluateMacros(block.content ?? '', uiVars, ctx);
    if (rendered.trim().length === 0) continue;

    const msg: RenderedMessage = {
      id: block.id,
      name: block.name,
      role: block.role,
      position: block.position,
      content: rendered,
    };
    messages.push(msg);

    if (block.position === 'pre_history') {
      preParts.push(rendered);
    } else if (block.position === 'post_history') {
      postParts.push(rendered);
    } else {
      inHistoryBlocks.push(msg);
      postParts.push(rendered);
    }
  }

  return {
    messages,
    preHistoryPrefix: preParts.join('\n\n'),
    postHistoryTail: postParts.join('\n\n'),
    inHistoryBlocks,
  };
}

export function simulateLumiverseTurn(
  preset: LumiversePreset,
  uiOverrides: Record<string, string | number>,
  ctx: RuntimeContext,
): TurnSimulationResult {
  const uiVars = new Map<string, string>();
  const block00 = preset.blocks[0];
  if (block00?.variables) {
    for (const v of block00.variables) {
      uiVars.set(v.name, String(v.defaultValue));
    }
  }
  for (const [k, v] of Object.entries(uiOverrides)) {
    uiVars.set(k, String(v));
  }

  const messages: RenderedMessage[] = [];
  const preParts: string[] = [];
  const postParts: string[] = [];

  for (const block of preset.blocks) {
    if (!block.enabled) continue;
    if (block.marker) continue;

    const rendered = evaluateMacros(block.content, uiVars, ctx);
    if (rendered.length === 0) continue;

    messages.push({
      id: block.id,
      role: block.role,
      position: block.position,
      content: rendered,
    });

    if (block.position === 'pre_history') {
      preParts.push(rendered);
    } else if (block.position === 'post_history') {
      postParts.push(rendered);
    }
  }

  return {
    messages,
    preHistoryPrefix: preParts.join('\n\n'),
    postHistoryTail: postParts.join('\n\n'),
    inHistoryBlocks: [],
  };
}

export function simulateSillyTavernTurn(
  preset: SillyTavernPreset,
  toggleOverrides: Record<string, boolean>,
  ctx: RuntimeContext,
): TurnSimulationResult {
  const promptMap = new Map(preset.prompts.map((p) => [p.identifier, p]));
  const orderEntries = preset.prompt_order[0]?.order ?? [];
  const emptyUi = new Map<string, string>();

  const messages: RenderedMessage[] = [];
  const preParts: string[] = [];
  const postParts: string[] = [];
  let seenHistory = false;

  for (const entry of orderEntries) {
    const prompt = promptMap.get(entry.identifier);
    if (!prompt) continue;

    const enabled =
      entry.identifier in toggleOverrides
        ? Boolean(toggleOverrides[entry.identifier])
        : entry.enabled;

    if (prompt.marker && prompt.identifier === 'chatHistory') {
      seenHistory = true;
      continue;
    }
    if (!enabled || prompt.marker) continue;

    const rendered = evaluateMacros(prompt.content, emptyUi, ctx);
    if (rendered.length === 0) continue;

    const position = seenHistory ? 'post_history' : 'pre_history';
    messages.push({
      id: prompt.identifier,
      role: prompt.role,
      position,
      content: rendered,
    });

    if (!seenHistory) {
      preParts.push(rendered);
    } else {
      postParts.push(rendered);
    }
  }

  return {
    messages,
    preHistoryPrefix: preParts.join('\n\n'),
    postHistoryTail: postParts.join('\n\n'),
    inHistoryBlocks: [],
  };
}
