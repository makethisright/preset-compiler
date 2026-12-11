import type {
  LumiversePosition,
  LumiverseRole,
  LumiverseV1Preset,
  LumiverseVariableDef,
  LumiverseVariableValue,
  SillyTavernPreset,
} from './types.ts';

export interface SimMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface RuntimeContext {
  /** Persistent chat variable bag (survives across turns unless wiped by Block 00) */
  chatVars: Map<string, string>;
  /** Per-turn local variable bag (`.foo` syntax; auto-initialized fresh per turn) */
  localVars?: Map<string, string>;
  /** Per-turn auto-incrementing counters (`{{rcounter::name}}`) */
  counters?: Map<string, number>;
  /** Built-in substitution values for turn simulation */
  builtins?: Record<string, string>;
  /** Optional chat history messages for `{{foreachMessage::window::alias}}` */
  messages?: SimMessage[];
  /** Optional character card tags for `characterTagTrigger` filtering */
  characterTags?: string[];
  /** Optional multiselect active option sets populated by `simulateLumiverseV1Turn` */
  uiMultiSets?: Map<string, Set<string>>;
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
  depth?: number;
  content: string;
}

export interface TurnSimulationResult {
  messages: RenderedMessage[];
  preHistoryPrefix: string;
  postHistoryTail: string;
  inHistoryBlocks: RenderedMessage[];
}

// ============================================================================
// Balanced-Brace Scanning Helpers
// ============================================================================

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

/** Splits `::`-separated arguments at brace depth 0 so nested `{{...}}` stay intact. */
function splitTopLevelArgs(inner: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < inner.length; i++) {
    if (inner[i] === '{' && inner[i + 1] === '{') {
      depth++;
      i++;
    } else if (inner[i] === '}' && inner[i + 1] === '}') {
      depth = Math.max(0, depth - 1);
      i++;
    } else if (depth === 0 && inner[i] === ':' && inner[i + 1] === ':') {
      parts.push(inner.slice(start, i));
      start = i + 2;
      i++;
    }
  }
  parts.push(inner.slice(start));
  return parts;
}

function isIfOpenAt(text: string, idx: number): boolean {
  return (
    text.startsWith('{{if::', idx) ||
    text.startsWith('{{if ', idx) ||
    text.startsWith('{{#if ', idx) ||
    text.startsWith('{{#if::', idx)
  );
}

interface IfChainBranch {
  /** Condition expression, or null for `{{else}}` */
  cond: string | null;
  body: string;
}

function parseIfChain(
  text: string,
  firstCond: string,
  bodyStartIdx: number,
): { branches: IfChainBranch[]; endIfIdx: number } {
  const branches: IfChainBranch[] = [];
  let ifDepth = 1;
  let unlessDepth = 0;
  let currentCond: string | null = firstCond;
  let segmentStart = bodyStartIdx;

  for (let i = bodyStartIdx; i < text.length; i++) {
    if (isIfOpenAt(text, i)) {
      ifDepth++;
      i += 4;
    } else if (text.startsWith('{{unless::', i) || text.startsWith('{{unless ', i)) {
      unlessDepth++;
      i += 8;
    } else if (text.startsWith('{{/unless}}', i)) {
      unlessDepth = Math.max(0, unlessDepth - 1);
      i += 10;
    } else if (
      ifDepth === 1 &&
      unlessDepth === 0 &&
      (text.startsWith('{{elseif::', i) || text.startsWith('{{elseif ', i))
    ) {
      const close = findMatchingClose(text, i);
      if (close !== -1) {
        branches.push({ cond: currentCond, body: text.slice(segmentStart, i) });
        const tagInner = text.slice(i + 2, close);
        currentCond = tagInner.startsWith('elseif::') ? tagInner.slice(8) : tagInner.slice(7);
        segmentStart = close + 2;
        i = close + 1;
      }
    } else if (ifDepth === 1 && unlessDepth === 0 && text.startsWith('{{else}}', i)) {
      branches.push({ cond: currentCond, body: text.slice(segmentStart, i) });
      currentCond = null;
      segmentStart = i + '{{else}}'.length;
      i += 7;
    } else if (text.startsWith('{{/if}}', i)) {
      ifDepth--;
      if (ifDepth === 0) {
        branches.push({ cond: currentCond, body: text.slice(segmentStart, i) });
        return { branches, endIfIdx: i };
      }
      i += 6;
    }
  }
  return { branches: [], endIfIdx: -1 };
}

function findUnlessBranches(
  text: string,
  bodyStartIdx: number,
): { elseIdx: number; endIdx: number } {
  let unlessDepth = 1;
  let ifDepth = 0;
  let elseIdx = -1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith('{{unless::', i) || text.startsWith('{{unless ', i)) {
      unlessDepth++;
      i += 8;
    } else if (isIfOpenAt(text, i)) {
      ifDepth++;
      i += 4;
    } else if (text.startsWith('{{/if}}', i)) {
      ifDepth = Math.max(0, ifDepth - 1);
      i += 6;
    } else if (text.startsWith('{{else}}', i) && unlessDepth === 1 && ifDepth === 0 && elseIdx === -1) {
      elseIdx = i;
      i += 7;
    } else if (text.startsWith('{{/unless}}', i)) {
      unlessDepth--;
      if (unlessDepth === 0) return { elseIdx, endIdx: i };
      i += 10;
    }
  }
  return { elseIdx: -1, endIdx: -1 };
}

function findMatchingTagClose(
  text: string,
  bodyStartIdx: number,
  openPrefix: string,
  closeTag: string,
): number {
  let depth = 1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith(openPrefix, i)) {
      depth++;
      i += openPrefix.length - 1;
    } else if (text.startsWith(closeTag, i)) {
      depth--;
      if (depth === 0) return i;
      i += closeTag.length - 1;
    }
  }
  return -1;
}

function findMatchingEndSetVar(text: string, bodyStartIdx: number): number {
  let depth = 1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith('{{setvar::', i)) {
      const close = findMatchingClose(text, i);
      if (close !== -1) {
        const inner = text.slice(i + 10, close);
        if (splitTopLevelArgs(inner).length === 1) {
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

/**
 * Finds matching `{{/trim}}` for a paired `{{trim}}...{{/trim}}` block.
 * Returns -1 when `{{trim}}` is used in standalone whitespace-stripping mode.
 */
function findMatchingEndTrim(text: string, bodyStartIdx: number): number {
  let depth = 1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith('{{trim}}', i)) {
      depth++;
      i += 7;
    } else if (text.startsWith('{{/trim}}', i)) {
      depth--;
      if (depth === 0) return i;
      i += 8;
    }
  }
  return -1;
}

function findMatchingEndSwitch(text: string, bodyStartIdx: number): number {
  let depth = 1;
  for (let i = bodyStartIdx; i < text.length; i++) {
    if (text.startsWith('{{switch::', i)) {
      const close = findMatchingClose(text, i);
      if (close !== -1) {
        const args = splitTopLevelArgs(text.slice(i + 10, close));
        if (args.length === 1) {
          depth++;
        }
        i = close + 1;
      }
    } else if (text.startsWith('{{/switch}}', i)) {
      depth--;
      if (depth === 0) return i;
      i += 10;
    }
  }
  return -1;
}

// ============================================================================
// Safe Arithmetic & Condition Evaluators
// ============================================================================

function safeCalc(expr: string): number {
  const tokens: string[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i]!;
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if ('+-*/%()'.includes(ch)) {
      tokens.push(ch);
      i++;
      continue;
    }
    const numMatch = expr.slice(i).match(/^\d+(?:\.\d+)?/);
    if (numMatch) {
      tokens.push(numMatch[0]!);
      i += numMatch[0]!.length;
      continue;
    }
    // Skip unexpected tokens gracefully
    i++;
  }

  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const parseExpr = (): number => {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };

  const parseTerm = (): number => {
    let left = parseUnary();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = consume();
      const right = parseUnary();
      if (op === '*') left *= right;
      else if (op === '/') left = right === 0 ? 0 : left / right;
      else left = right === 0 ? 0 : left % right;
    }
    return left;
  };

  const parseUnary = (): number => {
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    if (peek() === '(') {
      consume();
      const val = parseExpr();
      if (peek() === ')') consume();
      return val;
    }
    const tok = consume();
    const num = Number(tok);
    return Number.isFinite(num) ? num : 0;
  };

  if (tokens.length === 0) return 0;
  const result = parseExpr();
  return Number.isFinite(result) ? result : 0;
}

function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '0';
  if (Number.isInteger(n)) return String(n);
  return String(Number(n.toFixed(6)));
}

function isTruthy(val: string): boolean {
  const t = val.trim().toLowerCase();
  return t.length > 0 && t !== '0' && t !== 'false' && t !== 'no' && t !== 'null' && t !== 'undefined';
}

function isInValueList(listStr: string, needle: string): boolean {
  const target = needle.trim();
  if (!target) return false;
  return listStr
    .split(/[,\r\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .includes(target);
}

function resolveConditionOperand(
  raw: string,
  uiVars: Map<string, string>,
  ctx: RuntimeContext,
): string {
  const trimmed = raw.trim();
  if (/^\.[a-zA-Z_][a-zA-Z0-9_.-]*$/.test(trimmed)) {
    const name = trimmed.slice(1);
    return (ctx.localVars?.get(name) ?? ctx.chatVars.get(name) ?? '').trim();
  }
  if (/^@[a-zA-Z_][a-zA-Z0-9_.-]*$/.test(trimmed)) {
    const name = trimmed.slice(1);
    return (ctx.chatVars.get(name) ?? '').trim();
  }
  return evaluateMacros(trimmed, uiVars, ctx).trim();
}

function findTopLevelComparison(
  expr: string,
): { op: '==' | '!=' | '>=' | '<=' | '>' | '<'; idx: number } | null {
  let depth = 0;
  for (let i = 0; i < expr.length; i++) {
    if (expr[i] === '{' && expr[i + 1] === '{') {
      depth++;
      i++;
    } else if (expr[i] === '}' && expr[i + 1] === '}') {
      depth = Math.max(0, depth - 1);
      i++;
    } else if (depth === 0) {
      const two = expr.slice(i, i + 2);
      if (two === '==' || two === '!=' || two === '>=' || two === '<=') {
        return { op: two, idx: i };
      }
      const one = expr[i];
      if (one === '>' || one === '<') {
        return { op: one, idx: i };
      }
    }
  }
  return null;
}

function evaluateCondition(
  rawCond: string,
  uiVars: Map<string, string>,
  ctx: RuntimeContext,
): boolean {
  const trimmedRaw = rawCond.trim();
  if (trimmedRaw.startsWith('!')) {
    return !isTruthy(resolveConditionOperand(trimmedRaw.slice(1), uiVars, ctx));
  }

  // Handle `{{if::{{var::x}}::ison::val}}` syntax (preferring exact multiselect set)
  const topArgs = splitTopLevelArgs(trimmedRaw);
  if (topArgs.length === 3 && topArgs[1]!.trim() === 'ison') {
    const rhs = evaluateMacros(topArgs[2]!, uiVars, ctx).trim();
    const varRef = topArgs[0]!.trim().match(/^\{\{var::([a-zA-Z0-9_]+)\}\}$/);
    if (varRef) {
      const multiSet = ctx.uiMultiSets?.get(varRef[1]!);
      if (multiSet) return multiSet.has(rhs);
    }
    const lhs = evaluateMacros(topArgs[0]!, uiVars, ctx);
    return isInValueList(lhs, rhs);
  }

  if (!trimmedRaw.includes('\n')) {
    const cmp = findTopLevelComparison(trimmedRaw);
    if (cmp) {
      const lhs = resolveConditionOperand(trimmedRaw.slice(0, cmp.idx), uiVars, ctx);
      const rhs = resolveConditionOperand(trimmedRaw.slice(cmp.idx + cmp.op.length), uiVars, ctx);
      if (cmp.op === '==') return lhs === rhs;
      if (cmp.op === '!=') return lhs !== rhs;
      const lhsNum = Number(lhs);
      const rhsNum = Number(rhs);
      if (Number.isFinite(lhsNum) && Number.isFinite(rhsNum)) {
        if (cmp.op === '>=') return lhsNum >= rhsNum;
        if (cmp.op === '<=') return lhsNum <= rhsNum;
        if (cmp.op === '>') return lhsNum > rhsNum;
        if (cmp.op === '<') return lhsNum < rhsNum;
      }
      return false;
    }
  }

  return isTruthy(resolveConditionOperand(trimmedRaw, uiVars, ctx));
}

// ============================================================================
// Full Lumiverse Balanced-Brace Macro Evaluator
// ============================================================================

/**
 * Evaluates Lumiverse & SillyTavern macro templates with balanced-brace nesting:
 * - Comments: `{{// ...}}`
 * - Control flow: `{{if}}/{{elseif}}/{{else}}/{{/if}}`, `{{#if}}`, `{{unless}}/{{/unless}}`,
 *   inline & block `{{switch}}/{{case}}/{{default}}/{{/switch}}`
 * - Loops: `{{foreachChatVar::prefix::alias}}...{{/foreachChatVar}}`,
 *   `{{foreachMessage::window::alias}}...{{/foreachMessage}}`
 * - Variables: `{{.local = expr}}`, `{{.local}}`, `{{@chat = expr}}`, `{{@chat}}`,
 *   `{{setvar}}`, `{{getvar}}`, `{{setchatvar}}`, `{{getchatvar}}`, `{{haschatvar}}`,
 *   `{{var::name}}`, `{{var::name::ison::val}}`
 * - Expressions: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `and`, `or`, `not`, `blank`, `default`,
 *   `lower`, `upper`, `len`, `number`, `matches`, `includes`, `split`, `count`, `truncate`,
 *   `calc`, `clamp`, `floor`, `ceil`, `round`, `abs`, `max`, `min`, `mod`, `rcounter`, `newline`
 * - Randomness: `{{roll::spec}}`, `{{random::...}}`
 * - Trimming: paired `{{trim}}...{{/trim}}` AND standalone `{{trim}}`
 * - Builtins: `{{user}}`, `{{char}}`, `{{model}}`, `{{messageCount}}`, etc.
 */
export function evaluateMacros(
  input: string,
  uiVars: Map<string, string>,
  ctx: RuntimeContext,
): string {
  const localVars = (ctx.localVars ??= new Map<string, string>());
  const counters = (ctx.counters ??= new Map<string, number>());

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

    // 1. Comments
    if (inner.startsWith('//')) {
      i = afterClose;
      continue;
    }

    // 2. Conditionals: {{if::...}} / {{if ...}} / {{#if ...}} with {{elseif}} & {{else}}
    if (
      inner.startsWith('if::') ||
      inner.startsWith('if ') ||
      inner.startsWith('#if ') ||
      inner.startsWith('#if::')
    ) {
      const rawCond = inner.startsWith('if::')
        ? inner.slice(4)
        : inner.startsWith('if ')
          ? inner.slice(3)
          : inner.startsWith('#if::')
            ? inner.slice(5)
            : inner.slice(4);
      const { branches, endIfIdx } = parseIfChain(input, rawCond, afterClose);
      if (endIfIdx === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }

      for (const br of branches) {
        if (br.cond === null || evaluateCondition(br.cond, uiVars, ctx)) {
          if (br.body.length > 0) {
            out.push(evaluateMacros(br.body, uiVars, ctx));
          }
          break;
        }
      }
      i = endIfIdx + '{{/if}}'.length;
      continue;
    }

    // 3. {{unless::...}} ... {{else}} ... {{/unless}}
    if (inner.startsWith('unless::') || inner.startsWith('unless ')) {
      const { elseIdx, endIdx } = findUnlessBranches(input, afterClose);
      if (endIdx === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }
      const rawCond = inner.startsWith('unless::') ? inner.slice(8) : inner.slice(7);
      const truthy = evaluateCondition(rawCond, uiVars, ctx);
      const unlessBody =
        elseIdx !== -1 ? input.slice(afterClose, elseIdx) : input.slice(afterClose, endIdx);
      const elseBody =
        elseIdx !== -1 ? input.slice(elseIdx + '{{else}}'.length, endIdx) : '';
      const chosen = !truthy ? unlessBody : elseBody;
      if (chosen.length > 0) {
        out.push(evaluateMacros(chosen, uiVars, ctx));
      }
      i = endIdx + '{{/unless}}'.length;
      continue;
    }

    // 4. {{switch::...}} (both inline and block forms)
    if (inner.startsWith('switch::')) {
      const args = splitTopLevelArgs(inner.slice('switch::'.length));
      if (args.length > 1) {
        // Inline: {{switch::target::k1::v1::k2::v2::fallback}}
        const target = evaluateMacros(args[0]!, uiVars, ctx).trim();
        let matched = false;
        for (let idx = 1; idx + 1 < args.length; idx += 2) {
          const caseKey = evaluateMacros(args[idx]!, uiVars, ctx).trim();
          if (caseKey === target) {
            out.push(evaluateMacros(args[idx + 1]!, uiVars, ctx));
            matched = true;
            break;
          }
        }
        if (!matched && args.length % 2 === 0) {
          out.push(evaluateMacros(args[args.length - 1]!, uiVars, ctx));
        }
        i = afterClose;
        continue;
      }

      // Block: {{switch::target}}...{{case::k}}...{{/case}}...{{default}}...{{/default}}...{{/switch}}
      const endSwIdx = findMatchingEndSwitch(input, afterClose);
      if (endSwIdx === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }
      const target = evaluateMacros(args[0]!, uiVars, ctx).trim();
      const swBody = input.slice(afterClose, endSwIdx);
      let cursor = 0;
      let matchedBody: string | null = null;
      let defaultBody: string | null = null;

      while (cursor < swBody.length) {
        const nextOpen = swBody.indexOf('{{', cursor);
        if (nextOpen === -1) break;
        const nextClose = findMatchingClose(swBody, nextOpen);
        if (nextClose === -1) break;
        const tag = swBody.slice(nextOpen + 2, nextClose);
        const bodyPos = nextClose + 2;

        if (tag.startsWith('case::')) {
          const endCase = findMatchingTagClose(swBody, bodyPos, '{{case::', '{{/case}}');
          if (endCase === -1) break;
          if (matchedBody === null) {
            const caseKeys = splitTopLevelArgs(tag.slice(6)).map((k) =>
              evaluateMacros(k, uiVars, ctx).trim(),
            );
            if (caseKeys.includes(target)) {
              matchedBody = swBody.slice(bodyPos, endCase);
            }
          }
          cursor = endCase + '{{/case}}'.length;
        } else if (tag.trim() === 'default') {
          const endDef = findMatchingTagClose(swBody, bodyPos, '{{default}}', '{{/default}}');
          if (endDef === -1) break;
          defaultBody = swBody.slice(bodyPos, endDef);
          cursor = endDef + '{{/default}}'.length;
        } else {
          cursor = bodyPos;
        }
      }

      const chosen = matchedBody ?? defaultBody;
      if (chosen) {
        out.push(evaluateMacros(chosen, uiVars, ctx));
      }
      i = endSwIdx + '{{/switch}}'.length;
      continue;
    }

    // 5. {{foreachChatVar::prefix::alias}}...{{/foreachChatVar}}
    if (inner.startsWith('foreachChatVar::')) {
      const endLoop = findMatchingTagClose(
        input,
        afterClose,
        '{{foreachChatVar::',
        '{{/foreachChatVar}}',
      );
      if (endLoop === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }
      const args = splitTopLevelArgs(inner.slice('foreachChatVar::'.length));
      const prefix = evaluateMacros(args[0] ?? '', uiVars, ctx);
      const alias = (args[1] ?? 'item').trim();
      const body = input.slice(afterClose, endLoop);
      const matching = [...ctx.chatVars.entries()]
        .filter(([k]) => k.startsWith(prefix))
        .sort(([a], [b]) => a.localeCompare(b));

      for (let idx = 0; idx < matching.length; idx++) {
        const [k, v] = matching[idx]!;
        localVars.set(alias, k);
        localVars.set(`${alias}_value`, v);
        localVars.set(`${alias}_index`, String(idx));
        localVars.set(`${alias}_last`, idx === matching.length - 1 ? 'true' : '');
        out.push(evaluateMacros(body, uiVars, ctx));
      }
      i = endLoop + '{{/foreachChatVar}}'.length;
      continue;
    }

    // 6. {{foreachMessage::window::alias}}...{{/foreachMessage}}
    if (inner.startsWith('foreachMessage::')) {
      const endLoop = findMatchingTagClose(
        input,
        afterClose,
        '{{foreachMessage::',
        '{{/foreachMessage}}',
      );
      if (endLoop === -1) {
        out.push(input.slice(openIdx, afterClose));
        i = afterClose;
        continue;
      }
      const args = splitTopLevelArgs(inner.slice('foreachMessage::'.length));
      const win = Math.max(0, Math.floor(Number(evaluateMacros(args[0] ?? '0', uiVars, ctx)) || 0));
      const alias = (args[1] ?? 'm').trim();
      const body = input.slice(afterClose, endLoop);
      const msgs = win === 0 ? [] : (ctx.messages ?? []).slice(-win);

      for (let idx = 0; idx < msgs.length; idx++) {
        const m = msgs[idx]!;
        localVars.set(alias, m.content);
        localVars.set(`${alias}_is_user`, m.role === 'user' ? 'true' : '');
        localVars.set(`${alias}_number`, String(idx + 1));
        localVars.set(`${alias}_index`, String(idx));
        localVars.set(`${alias}_last`, idx === msgs.length - 1 ? 'true' : '');
        out.push(evaluateMacros(body, uiVars, ctx));
      }
      i = endLoop + '{{/foreachMessage}}'.length;
      continue;
    }

    // 7. Paired {{trim}}...{{/trim}} vs standalone {{trim}}
    if (inner.trim() === 'trim') {
      const endTrim = findMatchingEndTrim(input, afterClose);
      if (endTrim !== -1) {
        const innerBody = input.slice(afterClose, endTrim);
        out.push(evaluateMacros(innerBody, uiVars, ctx).trim());
        i = endTrim + '{{/trim}}'.length;
        continue;
      }
      out.push('{{trim}}');
      i = afterClose;
      continue;
    }

    // 8. Scoped local variable assignment/read: {{.name = expr}} and {{.name}}
    if (inner.startsWith('.')) {
      const assignMatch = inner.match(/^\.([a-zA-Z_][a-zA-Z0-9_.-]*)\s*=(?!=)\s*([\s\S]*)$/);
      if (assignMatch) {
        const name = assignMatch[1]!;
        const val = evaluateMacros(assignMatch[2]!, uiVars, ctx);
        localVars.set(name, val);
        i = afterClose;
        continue;
      }
      const name = inner.slice(1).trim();
      out.push(localVars.get(name) ?? ctx.chatVars.get(name) ?? '');
      i = afterClose;
      continue;
    }

    // 9. Persistent chat variable assignment/read: {{@name = expr}} and {{@name}}
    if (inner.startsWith('@')) {
      const assignMatch = inner.match(/^@([a-zA-Z_][a-zA-Z0-9_.-]*)\s*=(?!=)\s*([\s\S]*)$/);
      if (assignMatch) {
        const name = assignMatch[1]!;
        const val = evaluateMacros(assignMatch[2]!, uiVars, ctx);
        ctx.chatVars.set(name, val);
        i = afterClose;
        continue;
      }
      const name = inner.slice(1).trim();
      out.push(ctx.chatVars.get(name) ?? '');
      i = afterClose;
      continue;
    }

    // 10. {{setvar::...}} & {{setchatvar::...}} (including dynamic names & block form)
    if (inner.startsWith('setvar::') || inner.startsWith('setchatvar::')) {
      const isChat = inner.startsWith('setchatvar::');
      const rest = inner.slice(isChat ? 'setchatvar::'.length : 'setvar::'.length);
      const args = splitTopLevelArgs(rest);
      if (args.length >= 2) {
        const name = evaluateMacros(args[0]!, uiVars, ctx).trim();
        const rawVal = args.slice(1).join('::');
        const resolved = evaluateMacros(rawVal, uiVars, ctx);
        ctx.chatVars.set(name, resolved);
        i = afterClose;
        continue;
      }

      const name = evaluateMacros(args[0]!, uiVars, ctx).trim();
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

    // 11. {{getvar::...}}, {{getchatvar::...}}, {{haschatvar::...}}
    if (inner.startsWith('getvar::') || inner.startsWith('getchatvar::')) {
      const isChat = inner.startsWith('getchatvar::');
      const prefixLen = isChat ? 'getchatvar::'.length : 'getvar::'.length;
      const name = evaluateMacros(inner.slice(prefixLen), uiVars, ctx).trim();
      out.push(isChat ? (ctx.chatVars.get(name) ?? '') : (ctx.chatVars.get(name) ?? localVars.get(name) ?? ''));
      i = afterClose;
      continue;
    }

    if (inner.startsWith('haschatvar::')) {
      const name = evaluateMacros(inner.slice('haschatvar::'.length), uiVars, ctx).trim();
      out.push(ctx.chatVars.has(name) ? 'true' : '');
      i = afterClose;
      continue;
    }

    // 12. {{var::name}} and {{var::name::ison::val}}
    if (inner.startsWith('var::')) {
      const args = splitTopLevelArgs(inner.slice('var::'.length));
      const name = evaluateMacros(args[0]!, uiVars, ctx).trim();
      if (args.length >= 3 && args[1]!.trim() === 'ison') {
        const needle = evaluateMacros(args[2]!, uiVars, ctx).trim();
        const multiSet = ctx.uiMultiSets?.get(name);
        if (multiSet) {
          out.push(multiSet.has(needle) ? 'true' : '');
        } else {
          const val = uiVars.get(name) ?? ctx.chatVars.get(name) ?? '';
          out.push(isInValueList(val, needle) ? 'true' : '');
        }
        i = afterClose;
        continue;
      }
      out.push(uiVars.get(name) ?? ctx.chatVars.get(name) ?? '');
      i = afterClose;
      continue;
    }

    // 13. Comparison, boolean, string & math expression helpers
    const colonIdx = inner.indexOf('::');
    if (colonIdx !== -1) {
      const fnName = inner.slice(0, colonIdx).trim();
      const rawArgStr = inner.slice(colonIdx + 2);
      const args = splitTopLevelArgs(rawArgStr);

      let handled = true;
      switch (fnName) {
        case 'len': {
          const val = evaluateMacros(rawArgStr, uiVars, ctx);
          out.push(String(val.length));
          break;
        }
        case 'eq': {
          const a = evaluateMacros(args[0] ?? '', uiVars, ctx).trim();
          const b = evaluateMacros(args[1] ?? '', uiVars, ctx).trim();
          out.push(a === b ? 'true' : '');
          break;
        }
        case 'ne': {
          const a = evaluateMacros(args[0] ?? '', uiVars, ctx).trim();
          const b = evaluateMacros(args[1] ?? '', uiVars, ctx).trim();
          out.push(a !== b ? 'true' : '');
          break;
        }
        case 'gt': {
          const a = Number(evaluateMacros(args[0] ?? '', uiVars, ctx).trim());
          const b = Number(evaluateMacros(args[1] ?? '', uiVars, ctx).trim());
          out.push(Number.isFinite(a) && Number.isFinite(b) && a > b ? 'true' : '');
          break;
        }
        case 'gte': {
          const a = Number(evaluateMacros(args[0] ?? '', uiVars, ctx).trim());
          const b = Number(evaluateMacros(args[1] ?? '', uiVars, ctx).trim());
          out.push(Number.isFinite(a) && Number.isFinite(b) && a >= b ? 'true' : '');
          break;
        }
        case 'lt': {
          const a = Number(evaluateMacros(args[0] ?? '', uiVars, ctx).trim());
          const b = Number(evaluateMacros(args[1] ?? '', uiVars, ctx).trim());
          out.push(Number.isFinite(a) && Number.isFinite(b) && a < b ? 'true' : '');
          break;
        }
        case 'lte': {
          const a = Number(evaluateMacros(args[0] ?? '', uiVars, ctx).trim());
          const b = Number(evaluateMacros(args[1] ?? '', uiVars, ctx).trim());
          out.push(Number.isFinite(a) && Number.isFinite(b) && a <= b ? 'true' : '');
          break;
        }
        case 'and': {
          const ok = args.every((a) => evaluateCondition(a, uiVars, ctx));
          out.push(ok ? 'true' : '');
          break;
        }
        case 'or': {
          const ok = args.some((a) => evaluateCondition(a, uiVars, ctx));
          out.push(ok ? 'true' : '');
          break;
        }
        case 'not': {
          const ok = !evaluateCondition(args[0] ?? '', uiVars, ctx);
          out.push(ok ? 'true' : '');
          break;
        }
        case 'blank': {
          const val = evaluateMacros(args[0] ?? '', uiVars, ctx);
          out.push(val.trim().length === 0 ? 'true' : '');
          break;
        }
        case 'default': {
          const primary = evaluateMacros(args[0] ?? '', uiVars, ctx);
          const fallback = evaluateMacros(args[1] ?? '', uiVars, ctx);
          out.push(primary.trim().length > 0 ? primary : fallback);
          break;
        }
        case 'lower': {
          out.push(evaluateMacros(rawArgStr, uiVars, ctx).toLowerCase());
          break;
        }
        case 'upper': {
          out.push(evaluateMacros(rawArgStr, uiVars, ctx).toUpperCase());
          break;
        }
        case 'number': {
          const n = Number(evaluateMacros(args[0] ?? '', uiVars, ctx).trim());
          out.push(Number.isFinite(n) ? formatNumber(n) : '0');
          break;
        }
        case 'matches': {
          const str = evaluateMacros(args[0] ?? '', uiVars, ctx);
          const pattern = evaluateMacros(args[1] ?? '', uiVars, ctx);
          const flags = evaluateMacros(args[2] ?? '', uiVars, ctx).trim();
          try {
            out.push(new RegExp(pattern, flags).test(str) ? 'true' : '');
          } catch {
            out.push('');
          }
          break;
        }
        case 'includes': {
          const str = evaluateMacros(args[0] ?? '', uiVars, ctx);
          const sub = evaluateMacros(args[1] ?? '', uiVars, ctx);
          out.push(sub.length > 0 && str.includes(sub) ? 'true' : '');
          break;
        }
        case 'split': {
          const str = evaluateMacros(args[0] ?? '', uiVars, ctx);
          const sep = evaluateMacros(args[1] ?? ',', uiVars, ctx);
          const idx = Math.floor(Number(evaluateMacros(args[2] ?? '0', uiVars, ctx)) || 0);
          out.push(str.split(sep)[idx] ?? '');
          break;
        }
        case 'count': {
          const str = evaluateMacros(args[0] ?? '', uiVars, ctx).trim();
          if (!str) {
            out.push('0');
          } else {
            out.push(String(str.split(',').filter((s) => s.trim().length > 0).length));
          }
          break;
        }
        case 'truncate': {
          const str = evaluateMacros(args[0] ?? '', uiVars, ctx);
          const maxLen = Math.max(0, Math.floor(Number(evaluateMacros(args[1] ?? '0', uiVars, ctx)) || 0));
          out.push(str.slice(0, maxLen));
          break;
        }
        case 'calc': {
          const expr = evaluateMacros(rawArgStr, uiVars, ctx);
          out.push(formatNumber(safeCalc(expr)));
          break;
        }
        case 'clamp': {
          const v = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          const lo = Number(evaluateMacros(args[1] ?? '0', uiVars, ctx).trim());
          const hi = Number(evaluateMacros(args[2] ?? '0', uiVars, ctx).trim());
          const clamped = Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : 0));
          out.push(formatNumber(clamped));
          break;
        }
        case 'floor': {
          const v = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          out.push(String(Math.floor(Number.isFinite(v) ? v : 0)));
          break;
        }
        case 'ceil': {
          const v = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          out.push(String(Math.ceil(Number.isFinite(v) ? v : 0)));
          break;
        }
        case 'round': {
          const v = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          out.push(String(Math.round(Number.isFinite(v) ? v : 0)));
          break;
        }
        case 'abs': {
          const v = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          out.push(formatNumber(Math.abs(Number.isFinite(v) ? v : 0)));
          break;
        }
        case 'max': {
          const nums = args.map((a) => Number(evaluateMacros(a, uiVars, ctx).trim())).filter(Number.isFinite);
          out.push(nums.length > 0 ? formatNumber(Math.max(...nums)) : '0');
          break;
        }
        case 'min': {
          const nums = args.map((a) => Number(evaluateMacros(a, uiVars, ctx).trim())).filter(Number.isFinite);
          out.push(nums.length > 0 ? formatNumber(Math.min(...nums)) : '0');
          break;
        }
        case 'mod': {
          const a = Number(evaluateMacros(args[0] ?? '0', uiVars, ctx).trim());
          const b = Number(evaluateMacros(args[1] ?? '1', uiVars, ctx).trim());
          out.push(b === 0 ? '0' : formatNumber(a % b));
          break;
        }
        case 'rcounter': {
          const name = evaluateMacros(args[0] ?? 'default', uiVars, ctx).trim();
          const next = (counters.get(name) ?? 0) + 1;
          counters.set(name, next);
          out.push(String(next));
          break;
        }
        case 'roll': {
          const spec = evaluateMacros(rawArgStr, uiVars, ctx).trim();
          out.push(ctx.rollFn ? ctx.rollFn(spec) : '14');
          break;
        }
        case 'random': {
          const choices = args.map((c) => evaluateMacros(c, uiVars, ctx));
          out.push(ctx.randomFn ? ctx.randomFn(choices) : (choices[0] ?? ''));
          break;
        }
        default:
          handled = false;
      }

      if (handled) {
        i = afterClose;
        continue;
      }
    }

    // 14. Parameterless builtins & special tokens
    const trimmedKey = inner.trim();
    if (trimmedKey === 'newline') {
      out.push('\n');
      i = afterClose;
      continue;
    }

    if (ctx.builtins && trimmedKey in ctx.builtins) {
      out.push(ctx.builtins[trimmedKey]!);
      i = afterClose;
      continue;
    }

    // Case-insensitive fallback for {{USER}} / {{CHAR}}
    if (ctx.builtins && trimmedKey.toLowerCase() in ctx.builtins) {
      const lowerKey = trimmedKey.toLowerCase();
      if (lowerKey === 'user' || lowerKey === 'char') {
        out.push(ctx.builtins[lowerKey]!);
        i = afterClose;
        continue;
      }
    }

    out.push(input.slice(openIdx, afterClose));
    i = afterClose;
  }

  return out.join('').replace(/[ \t\r\n]*\{\{trim\}\}[ \t\r\n]*/g, '');
}

// ============================================================================
// Lumiverse V1 & SillyTavern Turn Simulators
// ============================================================================

function resolveVariableOptionValue(
  def: LumiverseVariableDef | undefined,
  rawVal: LumiverseVariableValue,
): { rendered: string; rawIdOrValue: LumiverseVariableValue; multiSet?: Set<string> } {
  if (!def) {
    if (Array.isArray(rawVal)) {
      return { rendered: rawVal.join(','), rawIdOrValue: rawVal, multiSet: new Set(rawVal) };
    }
    return { rendered: String(rawVal), rawIdOrValue: rawVal };
  }

  if (def.type === 'select' && def.options) {
    const str = String(rawVal);
    const byId = def.options.find((o) => o.id === str);
    if (byId) return { rendered: byId.value, rawIdOrValue: byId.id };
    const byVal = def.options.find((o) => o.value === str);
    if (byVal) return { rendered: byVal.value, rawIdOrValue: byVal.id };
    return { rendered: str, rawIdOrValue: str };
  }

  if (def.type === 'multiselect' && def.options) {
    const parseSep = def.separator && def.separator.length > 0 ? def.separator : ',';
    const list = Array.isArray(rawVal)
      ? rawVal
      : String(rawVal).trim().length === 0
        ? []
        : String(rawVal)
            .split(parseSep)
            .map((s) => s.trim())
            .filter(Boolean);

    const values: string[] = [];
    const multiSet = new Set<string>();
    const rawIds: string[] = [];
    for (const item of list) {
      const byId = def.options.find((o) => o.id === item);
      if (byId) {
        values.push(byId.value);
        multiSet.add(byId.value);
        multiSet.add(byId.id);
        rawIds.push(byId.id);
      } else {
        const byVal = def.options.find((o) => o.value === item);
        if (byVal) {
          values.push(byVal.value);
          multiSet.add(byVal.value);
          multiSet.add(byVal.id);
          rawIds.push(byVal.id);
        } else {
          values.push(item);
          multiSet.add(item);
          rawIds.push(item);
        }
      }
    }
    return {
      rendered: values.join(def.separator ?? ','),
      rawIdOrValue: rawIds,
      multiSet,
    };
  }

  return { rendered: String(rawVal), rawIdOrValue: rawVal };
}

export function simulateLumiverseV1Turn(
  preset: LumiverseV1Preset,
  uiOverrides: Record<string, LumiverseVariableValue>,
  ctx: RuntimeContext,
): TurnSimulationResult {
  // Index all variable definitions by name and by id
  const varDefByName = new Map<string, LumiverseVariableDef>();
  const varDefById = new Map<string, LumiverseVariableDef>();
  for (const block of preset.blocks) {
    for (const v of block.variables ?? []) {
      varDefByName.set(v.name, v);
      varDefById.set(v.id, v);
    }
  }

  // Collect raw values: schema defaults -> saved promptVariables -> per-turn uiOverrides
  const rawValues = new Map<string, LumiverseVariableValue>();
  for (const v of varDefByName.values()) {
    rawValues.set(v.name, v.defaultValue);
  }
  for (const bag of Object.values(preset.promptVariables ?? {})) {
    for (const [k, v] of Object.entries(bag)) {
      rawValues.set(k, v);
    }
  }
  for (const [k, v] of Object.entries(uiOverrides)) {
    rawValues.set(k, v);
  }

  const uiVars = new Map<string, string>();
  const resolvedRawByName = new Map<string, LumiverseVariableValue>();
  const uiMultiSets = new Map<string, Set<string>>();

  for (const [name, rawVal] of rawValues.entries()) {
    const def = varDefByName.get(name);
    const { rendered, rawIdOrValue, multiSet } = resolveVariableOptionValue(def, rawVal);
    uiVars.set(name, rendered);
    resolvedRawByName.set(name, rawIdOrValue);
    if (multiSet) uiMultiSets.set(name, multiSet);
  }

  // Fresh per-turn local scope & counters; preserve persistent ctx.chatVars
  const turnCtx: RuntimeContext = {
    ...ctx,
    localVars: new Map<string, string>(),
    counters: new Map<string, number>(),
    uiMultiSets,
  };

  const charTagSet = new Set((ctx.characterTags ?? []).map((t) => t.toLowerCase()));
  const messages: RenderedMessage[] = [];
  const preParts: string[] = [];
  const postParts: string[] = [];
  const inHistoryBlocks: RenderedMessage[] = [];

  for (const block of preset.blocks) {
    if (!block.enabled) continue;
    // Skip placeholder markers (e.g. chat_history, empty world_info/scenario/persona slots)
    if (block.marker === 'chat_history') continue;
    if (block.marker && block.marker !== 'category' && !block.content.trim()) continue;

    // Respect characterTagTrigger if set on the block
    if (block.characterTagTrigger && block.characterTagTrigger.length > 0) {
      const matchedTag = block.characterTagTrigger.some((t) => charTagSet.has(t.toLowerCase()));
      if (!matchedTag) continue;
    }

    // Resolve dynamic placementBinding if present
    let effectiveRole: LumiverseRole = block.role;
    let effectivePosition: LumiversePosition = block.position;
    let effectiveDepth = block.depth;

    if (block.placementBinding) {
      const boundVar = varDefById.get(block.placementBinding.variableId);
      if (boundVar) {
        const selectedId = String(resolvedRawByName.get(boundVar.name) ?? '');
        const bound = block.placementBinding.options[selectedId];
        if (bound) {
          effectiveRole = bound.role;
          effectivePosition = bound.position;
          effectiveDepth = bound.depth;
        }
      }
    }

    const rendered = evaluateMacros(block.content ?? '', uiVars, turnCtx);
    if (rendered.trim().length === 0) continue;

    const msg: RenderedMessage = {
      id: block.id,
      name: block.name,
      role: effectiveRole,
      position: effectivePosition,
      depth: effectiveDepth,
      content: rendered,
    };
    messages.push(msg);

    if (effectivePosition === 'pre_history') {
      preParts.push(rendered);
    } else if (effectivePosition === 'post_history') {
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

export function simulateSillyTavernTurn(
  preset: SillyTavernPreset,
  toggleOverrides: Record<string, boolean>,
  ctx: RuntimeContext,
): TurnSimulationResult {
  const promptMap = new Map(preset.prompts.map((p) => [p.identifier, p]));
  const orderEntries = preset.prompt_order[0]?.order ?? [];
  const emptyUi = new Map<string, string>();
  const turnCtx: RuntimeContext = {
    ...ctx,
    localVars: new Map<string, string>(),
    counters: new Map<string, number>(),
  };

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

    const rendered = evaluateMacros(prompt.content, emptyUi, turnCtx);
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
