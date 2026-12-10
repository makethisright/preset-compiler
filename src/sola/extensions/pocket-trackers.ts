import { defineExtension } from '../../../compiler/dsl.ts';

export const pocketTrackersExtension = defineExtension({
  key: "pocket_trackers",
  id: "22b06069-6d15-4712-b7d6-0f90fb857606",
  name: "Pocket Trackers 📱",
  role: "system",
  position: "in_history",
  depth: 0,
  enabled: true,
  isLocked: false,
  categoryVariables: [
  {
    "id": "65100065-9a9a-4c36-b40e-113cf71633bd",
    "name": "on_pocket_trackers",
    "label": "Pocket Trackers 📱",
    "type": "switch",
    "defaultValue": 0,
    "description": "Gives Sola Pocket's live tracker values. Needs Pocket in macro mode; shows a stray macro name without Pocket."
  }
],
  
  content: "{{if::{{var::on_pocket_trackers}}}}{{// Gives Sola the live tracker values from Pocket. Needs Pocket in macro mode; without Pocket, a stray macro name shows up.}}{{trim}}\n<pocket_trackers>\n{{pocket_trackers}}\n</pocket_trackers>{{trim}}{{/if}}",
});
