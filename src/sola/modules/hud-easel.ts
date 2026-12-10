import { defineModule } from '../../../compiler/dsl.ts';

export const hudEaselModules = [
  defineModule({
    key: 'zero_trackers',
    id: "01a17480-0a55-7000-b91c-b4bb1c586004",
    name: "Zero Trackers 😭",
    categoryKey: 'hud_easel',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: false,
    content: (ctx) => {
      const wipes = ctx.zeroTrackersVars.map((v) => `{{setvar::${v}::}}`).join('');
      return `{{if::{{var::on_zero_trackers}}}}{{// Turns every tracker off: no panel, no cards, no Easel, no Board, no Chatterbox, no footnotes. Prose only. Keep this block where it is; it has to come after every tracker it switches off.}}\n${wipes}{{trim}}{{/if}}`;
    },
  }),
];
