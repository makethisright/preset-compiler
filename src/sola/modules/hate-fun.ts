import { defineModule } from '../../../compiler/dsl.ts';

export const hateFunModules = [
  defineModule({
  "key": "ℹ_switches_only_no_prompts",
  "id": "01a1fa06-7142-7000-ace4-d14e21cc1b4b",
  "name": "ℹ️ Switches only (no prompts)",
  "categoryKey": "hate_fun",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": true,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "content": "{{// Empty on purpose; this block only holds the switches. The prompts live elsewhere: Zero HTML 😭 at the end of 07. Beautification, So No HUD? 😡 at the end of 11. Telemetry & State Trackers, and Zero Trackers 😭 at the end of 12. HUD, Easel & Extras. Just flip the switch.}}"
}),
];
