import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export function trackersSection(trackers: Plugin[]): Plugin {
  return definePlugin('section:trackers', (ctx) => {
    const g = ctx.group({
      key: "trackers",
      name: "📊 11. TELEMETRY & STATE TRACKERS",
      content: `{{if::{{var::on_master_hud}}}}{{setvar::tracker_location::inside of '<sola_hud>' tags}}{{else}}{{setvar::tracker_location::at the end of my response}}{{/if}}{{trim}}`,
      variableOrder: ["on_npc_roster","on_char_matrix","on_bond_chemistry","on_feeling_engine","on_thought_engine","on_heart_engine","on_bodies","on_sola_s_board","on_wardrobe_tracker","on_carried_inventory","on_active_scene_facts","on_time_tracker","on_director_notebook","on_tempo_agitator","on_d20_roleplay_system"],
    });
    g.block({
      key: "so_no_hud",
      name: "So No HUD? 😡",
      content: `{{if::{{var::on_so_no_hud}}}}{{// Removes the HUD box: trackers still run, but appear at the end of the reply without the panel around them. Turn Master HUD off with it. For no trackers at all, use Zero Trackers.}}
{{trim}}
{{setvar::no_hud::1}}{{setvar::tracker_location::at the end of my response}}{{trim}}{{/if}}`,
    });
    g.use(...trackers);
  });
}
