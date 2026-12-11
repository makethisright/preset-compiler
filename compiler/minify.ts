export type MinifyMode = 'off' | 'safe' | 'aggressive';

/**
 * Minifies compiled prompt macro/text content for smaller artifacts and fewer wasted tokens.
 *
 * - `'off'`        : untouched (ideal for 1:1 semantic/structural parity diffing)
 * - `'safe'`       : strips `{{// comments}}`, collapses consecutive `{{trim}}` tags,
 *                    strips trailing line whitespace, and collapses 3+ blank lines to 2
 * - `'aggressive'` : all of `'safe'`, plus removes blank lines between consecutive
 *                    `{{setvar::...}}{{trim}}` statements and trims leading/trailing whitespace
 */
export function minifyContent(content: string, mode: MinifyMode): string {
  if (mode === 'off' || !content) return content;

  let out = content;

  // 1. Strip {{// comment}} blocks (respecting nested braces? comments don't nest)
  out = out.replace(/\{\{\/\/[\s\S]*?\}\}/g, '');

  // 2. Collapse repeated standalone {{trim}} tags separated only by whitespace
  //    (skip when paired {{trim}}...{{/trim}} blocks are present to preserve nesting)
  if (!out.includes('{{/trim}}')) {
    out = out.replace(/(\{\{trim\}\})([ \t\r\n]*\{\{trim\}\})+/g, '{{trim}}');
  }

  // 3. Strip trailing spaces/tabs per line
  out = out.replace(/[ \t]+$/gm, '');

  // 4. Collapse 3+ consecutive newlines down to 2
  out = out.replace(/\n{3,}/g, '\n\n');

  if (mode === 'aggressive') {
    // Compact whitespace between consecutive {{trim}} and {{setvar::...}} or {{if...}}
    out = out.replace(/\{\{trim\}\}[ \t\r\n]+(?=\{\{(?:setvar::|if::|if |\/if\}\}))/g, '{{trim}}');
    // Remove leading/trailing whitespace on block boundaries
    out = out.trim();
  }

  return out;
}

/** Rough BPE token estimate (~4 chars/token) for build-time footprint reporting */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}
