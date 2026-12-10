/**
 * Example: a lean (~500-token), strict KV-cache-safe preset authored from scratch
 * using ONLY the compiler's single `Plugin` + `Slot<T>` primitive, `md` template
 * literals, colocated groups/controls, and deterministic compiler-generated UUIDv5s.
 */
import {
  createSlot,
  definePlugin,
  definePreset,
  type Plugin,
} from '../../compiler/engine.ts';
import { clearVars, getVar, md, setVar, trim, uiVar, when } from '../../compiler/macros.ts';

// 1. Define your preset's own domain hooks in 3 lines (zero compiler changes needed!)
const rulesSlot = createSlot<string>('minimal:rules');
const auditSlot = createSlot<string>('minimal:audit');
const voicesSlot = createSlot<{ label: string; value: string }>('minimal:voices');

// 2. Tiny userland helpers built on the single `definePlugin` primitive
function craftRule(opts: {
  key: string;
  name: string;
  description: string;
  defaultOn?: boolean;
  rule: string;
  audit: string;
}): Plugin {
  const sw = `on_${opts.key}`;
  const optVar = `opt_${opts.key}`;
  const chkVar = `chk_${opts.key}`;

  return definePlugin(`rule:${opts.key}`, (ctx) => {
    const g = ctx.getGroup('craft');
    g.variable({
      name: sw,
      label: opts.name,
      type: 'switch',
      defaultValue: opts.defaultOn ? 1 : 0,
      description: opts.description,
    });
    ctx.emit(rulesSlot, optVar);
    ctx.emit(auditSlot, chkVar);
    g.block({
      key: opts.key,
      name: opts.name,
      content: when(
        uiVar(sw),
        `\n${setVar(optVar, `${opts.rule}\n`)}\n${setVar(chkVar, `- ${opts.audit}\n`)}\n`,
      ) + trim,
    });
  });
}

function narratorVoice(opts: { key: string; label: string; guidance: string }): Plugin {
  return definePlugin(`voice:${opts.key}`, (ctx) => {
    ctx.emit(voicesSlot, { label: opts.label, value: opts.key });
    ctx.getGroup('core').block({
      key: `voice_${opts.key}`,
      name: opts.label,
      content:
        when(`${uiVar('pick_voice')} == ${opts.key}`, `\n${setVar('voice', opts.guidance)}\n`) +
        trim,
    });
  });
}

// 3. Compose the preset cleanly — colocated categories, readable prose, zero UUIDs!
export const minimalPreset = definePreset({
  slug: 'minimal-story',
  metadata: {
    name: 'Minimal Story Engine',
    description: 'Lean, strict KV-cache-safe storytelling preset (~500 tokens).',
    presetVersion: '1.0.0',
  },
  cacheHygieneMode: 'strict',
  minify: 'safe',
  plugins: [
    // Core group: Block 00 auto-reset + colocated voice selector + voice plugins
    definePlugin('section:core', (ctx) => {
      const g = ctx.group({
        key: 'core',
        name: 'Core & Voice',
        content: (rt) => clearVars(rt.resetVars()),
      });
      g.variable({
        name: 'pick_voice',
        label: 'Narrator Voice',
        type: 'select',
        defaultValue: 'grounded',
        options: (rt) => rt.read(voicesSlot),
      });
      g.use(
        narratorVoice({
          key: 'grounded',
          label: 'Grounded Literary',
          guidance: md`
            Write tactile, concrete prose anchored in physical detail and subtext.
            Keep pacing elastic: crisp during friction, unhurried during stillness.
          `,
        }),
        narratorVoice({
          key: 'noir',
          label: 'Spare Noir',
          guidance: md`
            Write sharp, low-lit, unsentimental prose. Favor contrast, withheld
            motives, and endings that stop on the sharpest concrete beat.
          `,
        }),
      );
    }),

    // Craft group: colocated optional rules (easy to add/remove in 1 line)
    definePlugin('section:craft', (ctx) => {
      ctx
        .group({ key: 'craft', name: 'Craft Rules' })
        .use(
          craftRule({
            key: 'agency',
            name: 'User Agency',
            description: 'Never speak, feel, or decide for {{user}}.',
            defaultOn: true,
            rule: 'Never write dialogue, internal thoughts, or decisive actions for {{user}}.',
            audit: 'Did I leave {{user}} free to speak and decide?',
          }),
          craftRule({
            key: 'anti_slop',
            name: 'Anti-Slop',
            description: 'Cut stock LLM idioms and ornamental filler.',
            defaultOn: true,
            rule: 'Avoid stock clichés ("shivers down their spine", "a testament to", "barely above a whisper").',
            audit: 'Any generic filler or cliché phrasing to cut?',
          }),
          craftRule({
            key: 'anti_orbit',
            name: 'Anti-Orbiting',
            description: 'NPCs pursue their own goals and boundaries.',
            defaultOn: false,
            rule: 'NPCs act from independent motives, partial knowledge, and real boundaries.',
            audit: 'Do NPCs act from their own priorities rather than revolving around {{user}}?',
          }),
        );
    }),

    // Assembly: static pre_history prefix -> chat_history -> dynamic post_history audit
    definePlugin('section:assembly', (ctx) => {
      const g = ctx.group({ key: 'assembly', name: 'Assembly' });

      g.block({
        key: 'system_prefix',
        name: 'System Prefix (Static)',
        position: 'pre_history',
        content: (rt) => md`
          <voice>
          ${getVar('voice')}
          </voice>

          <rules>
          ${rt.read(rulesSlot).map((v) => getVar(v)).join('')}</rules>
        `,
      });

      g.block({
        key: 'chat_history',
        name: 'Chat History',
        marker: 'chat_history',
        position: 'pre_history',
        content: '',
      });

      g.block({
        key: 'pre_reply_audit',
        name: 'Pre-Reply Audit (Dynamic)',
        position: 'post_history',
        content: (rt) => md`
          <audit>
          ${rt.read(auditSlot).map((v) => getVar(v)).join('')}</audit>
        `,
      });
    }),
  ],
});

export default minimalPreset;
