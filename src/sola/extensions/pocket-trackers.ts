import { solaExtension } from '../dsl.ts';

export const pocketTrackersExtension = solaExtension({
  key: "pocket_trackers",
  name: "Pocket Trackers 📱",
  
  categoryVariables: [
  {
    "name": "on_pocket_trackers",
    "label": "Pocket Trackers 📱",
    "type": "switch",
    "defaultValue": 0,
    "description": "Gives Sola Pocket's live tracker values. Needs Pocket in macro mode; shows a stray macro name without Pocket."
  }
],
  content: `{{if::{{var::on_pocket_trackers}}}}{{// Gives Sola the live tracker values from Pocket. Needs Pocket in macro mode; without Pocket, a stray macro name shows up.}}{{trim}}
<pocket_trackers>
{{pocket_trackers}}
</pocket_trackers>{{trim}}{{/if}}`,
});
