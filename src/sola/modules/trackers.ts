import { defineModule } from '../../../compiler/dsl.ts';

export const trackersModules = [
  defineModule({
  "key": "so_no_hud",
  "id": "01a10a14-0125-7000-b482-ec10255583e7",
  "name": "So No HUD? 😡",
  "categoryKey": "trackers",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "no_hud",
      "tracker_location"
    ]
  },
  "content": "{{if::{{var::on_so_no_hud}}}}{{// Removes the HUD box: trackers still run, but appear at the end of the reply without the panel around them. Turn Master HUD off with it. For no trackers at all, use Zero Trackers.}}\n{{trim}}\n{{setvar::no_hud::1}}{{setvar::tracker_location::at the end of my response}}{{trim}}{{/if}}"
}),
];
