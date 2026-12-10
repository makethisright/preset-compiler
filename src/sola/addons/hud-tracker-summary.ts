import { solaAddon } from '../dsl.ts';

export const hudTrackerSummaryAddon = solaAddon({
  key: "hud_tracker_summary",
  name: "HUD Tracker Summary 📋",
  categoryVariables: [
  {
    "name": "on_hud_tracker_summary",
    "label": "HUD Tracker Summary 📋",
    "type": "switch",
    "defaultValue": 0,
    "description": "Adds a short summary of the scene to the tracker panel."
  }
],
  hooks: {},
  content: `{{if::{{var::on_hud_tracker_summary}}}}{{// Adds a short summary of the scene to the bottom of the tracker panel.}}{{trim}}
{{setvar::sola_easel_summary::
### easel summary
* placement: I write a short scene overview inside <hud_summary> tags at the bottom of <sola_hud>, after the individual trackers.
* combine: I combine related information across trackers instead of listing each one separately.
* lead: I lead with the immediate situation and what it means right now.
* scope: I include only trackers that bear on the present scene.
* knowledge: I keep what characters know distinct from what only one character knows.
* uncertainty: I preserve uncertainty, interrupted actions, and unresolved outcomes.
* stillness: I report stillness plainly when nothing has changed.
* length: I write it in one short paragraph, usually two or three sentences.
* no prescribing: I never prescribe what happens next.}}{{trim}}{{/if}}`,
});
