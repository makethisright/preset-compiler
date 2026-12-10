import { defineModule } from '../../../compiler/dsl.ts';

export const hudTrackerSummaryAddon = defineModule({
  key: "hud_tracker_summary",
  id: "01a0debb-b416-704e-9c12-71ba824ed105",
  name: "HUD Tracker Summary 📋",
  categoryKey: 'hud_easel',
  role: "system",
  position: "pre_history",
  depth: 0,
  enabled: true,
  marker: null,
  isLocked: false,
  categoryVariables: [
  {
    "id": "bfeaa155-1a28-47b3-a4e4-e25a15fc899e",
    "name": "on_hud_tracker_summary",
    "label": "HUD Tracker Summary 📋",
    "type": "switch",
    "defaultValue": 0,
    "description": "Adds a short summary of the scene to the tracker panel."
  }
],
  hooks: {
  "resetVars": [
    "sola_easel_summary"
  ]
},
  stDefaultEnabled: Boolean(0),
  stGateVar: "on_hud_tracker_summary",
  content: "{{if::{{var::on_hud_tracker_summary}}}}{{// Adds a short summary of the scene to the bottom of the tracker panel.}}{{trim}}\n{{setvar::sola_easel_summary::\n### easel summary\n* placement: I write a short scene overview inside <hud_summary> tags at the bottom of <sola_hud>, after the individual trackers.\n* combine: I combine related information across trackers instead of listing each one separately.\n* lead: I lead with the immediate situation and what it means right now.\n* scope: I include only trackers that bear on the present scene.\n* knowledge: I keep what characters know distinct from what only one character knows.\n* uncertainty: I preserve uncertainty, interrupted actions, and unresolved outcomes.\n* stillness: I report stillness plainly when nothing has changed.\n* length: I write it in one short paragraph, usually two or three sentences.\n* no prescribing: I never prescribe what happens next.}}{{trim}}{{/if}}",
});
