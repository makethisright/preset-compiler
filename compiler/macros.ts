/**
 * Readable template & macro authoring helpers.
 * Write clean, indented multi-line prose in TypeScript; let the compiler
 * dedent, compose macros, and optionally minify for token efficiency.
 */

/**
 * Dedents a multi-line template literal cleanly so prompt prose can be
 * indented naturally inside TypeScript code without leaking leading spaces.
 */
export function md(strings: TemplateStringsArray, ...values: unknown[]): string {
  let raw = strings[0] ?? '';
  for (let i = 0; i < values.length; i++) {
    raw += String(values[i] ?? '') + (strings[i + 1] ?? '');
  }

  // Strip a single leading/trailing blank line introduced by opening/closing backticks
  const lines = raw.replace(/^\r?\n/, '').replace(/\r?\n[ \t]*$/, '').split(/\r?\n/);

  let minIndent = Infinity;
  for (const line of lines) {
    if (line.trim().length === 0) continue;
    const match = line.match(/^[ \t]*/);
    const indent = match ? match[0].length : 0;
    if (indent < minIndent) minIndent = indent;
  }
  if (!Number.isFinite(minIndent)) minIndent = 0;

  return lines.map((line) => line.slice(minIndent)).join('\n');
}

export const trim = '{{trim}}';

export function comment(text: string): string {
  return `{{// ${text}}}`;
}

export function uiVar(name: string): string {
  return `{{var::${name}}}`;
}

export function uiVarIsOn(name: string, optionValue: string): string {
  return `{{var::${name}::ison::${optionValue}}}`;
}

export function localVar(name: string): string {
  return `{{.${name}}}`;
}

export function setLocalVar(name: string, value: string): string {
  return `{{.${name} = ${value}}}`;
}

export function chatVar(name: string): string {
  return `{{@${name}}}`;
}

export function setChatVar(name: string, value: string): string {
  return `{{@${name} = ${value}}}`;
}

export function trimBlock(body: string): string {
  return `{{trim}}${body}{{/trim}}`;
}

export function eq(a: string, b: string): string {
  return `{{eq::${a}::${b}}}`;
}

export function ne(a: string, b: string): string {
  return `{{ne::${a}::${b}}}`;
}

export function unless(condition: string, body: string, elseBody?: string): string {
  if (elseBody !== undefined) {
    return `{{unless::${condition}}}${body}{{else}}${elseBody}{{/unless}}`;
  }
  return `{{unless::${condition}}}${body}{{/unless}}`;
}

export function getVar(name: string): string {
  return `{{getvar::${name}}}`;
}

export function len(expr: string): string {
  return `{{len::${expr}}}`;
}

export function setVar(name: string, value: string, withTrim = true): string {
  return `{{setvar::${name}::${value}}}${withTrim ? '{{trim}}' : ''}`;
}

export function setVarBlock(name: string, body: string, withTrim = true): string {
  return `{{setvar::${name}}}${body}{{/setvar}}${withTrim ? '{{trim}}' : ''}`;
}

export function clearVars(names: readonly string[], withTrim = true): string {
  return names.map((n) => `{{setvar::${n}::}}`).join('') + (withTrim ? '{{trim}}' : '');
}

export function when(condition: string, body: string, elseBody?: string): string {
  if (elseBody !== undefined) {
    return `{{if::${condition}}}${body}{{else}}${elseBody}{{/if}}`;
  }
  return `{{if::${condition}}}${body}{{/if}}`;
}

export function whenTruthy(expr: string, body: string, elseBody?: string): string {
  if (elseBody !== undefined) {
    return `{{if ${expr}}}${body}{{else}}${elseBody}{{/if}}`;
  }
  return `{{if ${expr}}}${body}{{/if}}`;
}

export function roll(dice: string): string {
  return `{{roll::${dice}}}`;
}

export function random(...choices: string[]): string {
  return `{{random::${choices.join('::')}}}`;
}

/** Joins non-empty lines/sections cleanly. */
export function joinLines(...parts: Array<string | false | null | undefined>): string {
  return parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join('\n');
}
