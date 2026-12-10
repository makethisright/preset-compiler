import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const hateFunSection: Plugin = definePlugin('section:hate_fun', (ctx) => {
  const g = ctx.group({
      key: "hate_fun",
      name: "😭 17. DO YOU HATE FUN?",
      content: `{{// Switches that turn whole features off: visual styling, the HUD box, and trackers.}}`,
      variables: [
        {
          "name": "on_zero_trackers",
          "label": "Zero Trackers 😭",
          "type": "switch",
          "defaultValue": 0,
          "description": "Turns every tracker and card off: no panel, no Easel, no Board, no Chatterbox, no footnotes. Prose only."
        },
        {
          "name": "on_so_no_hud",
          "label": "So No HUD? 😡",
          "type": "switch",
          "defaultValue": 0,
          "description": "Removes the box around the trackers at the end of a reply; the trackers themselves still run."
        },
        {
          "name": "on_zero_html",
          "label": "Zero HTML 😭",
          "type": "switch",
          "defaultValue": 0,
          "description": "Turns all visual styling off: plain text only, no colors, headers, cards or hover effects."
        }
      ],
      variableOrder: ["on_zero_trackers","on_so_no_hud","on_zero_html"],
  });
    g.block({
      key: "ℹ_switches_only_no_prompts",
      name: "ℹ️ Switches only (no prompts)",
      isLocked: true,
      content: `{{// Empty on purpose; this block only holds the switches. The prompts live elsewhere: Zero HTML 😭 at the end of 07. Beautification, So No HUD? 😡 at the end of 11. Telemetry & State Trackers, and Zero Trackers 😭 at the end of 12. HUD, Easel & Extras. Just flip the switch.}}`,
    });
});
