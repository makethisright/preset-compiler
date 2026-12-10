import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots, dedupe } from '../dsl.ts';

export function hudEaselSection(addons: Plugin[]): Plugin {
  return definePlugin('section:hud_easel', (ctx) => {
    const g = ctx.group({
      key: "hud_easel",
      name: "🎛️ 12. HUD, EASEL & EXTRAS",
      variableOrder: ["on_master_hud","on_hud_tracker_summary","on_sola_s_easel_director_note","on_easel_open_world","on_act_consequence_easel","on_story_novelty_easel","on_story_catalyst_easel","on_scholars_gloss_easel","on_sola_s_marginalia","on_crossroads"],
    });
    g.use(...addons);
    g.block({
      key: "zero_trackers",
      name: "Zero Trackers 😭",
      content: (rt) => {
        const wipes = dedupe(rt.read(solaSlots.zeroTrackers)).map((v) => `{{setvar::${v}::}}`).join('');
        return `{{if::{{var::on_zero_trackers}}}}{{// Turns every tracker off: no panel, no cards, no Easel, no Board, no Chatterbox, no footnotes. Prose only. Keep this block where it is; it has to come after every tracker it switches off.}}\n${wipes}{{trim}}{{/if}}`;
      },
    });
  });
}
