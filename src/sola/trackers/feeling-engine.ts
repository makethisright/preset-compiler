import { defineTracker } from '../../../compiler/dsl.ts';

export const feelingEngineTracker = defineTracker({
  key: "feeling_engine",
  id: "01a0debb-b416-7046-b036-d32bdfb0327a",
  name: "Feeling Engine 📊",
  switchVar: {
  "id": "66836886-a260-4d0b-bb45-145c1a81682c",
  "name": "on_feeling_engine",
  "label": "Feeling Engine 📊",
  "defaultValue": 1,
  "description": "Each character's mood: what they show and what they actually feel."
},
  optVar: "sola_opt_fengine",
  drawerOrder: 70,
  content: "{{if::{{var::on_feeling_engine}}}}{{// A tracker card for each character's mood. Inner Weather (0–4) shows how open or guarded they seem, not whether they are good or happy; Tenderness, Fury, Dread and Yearning show what they feel underneath.}}\n{{trim}}\n{{setvar::sola_opt_fengine::\n## feeling engine\ngoal: I track each active NPC's outward emotional temperature (IW) and internal emotional vectors (TFDY).\n* subjects: I evaluate the lead NPC and any secondary NPC whose choices materially drive this turn.\n\n### inner weather scale\n* 0 = frostbound: defensive, closed, and emotionally withdrawn.\n* 1 = cool: guarded, contained, and measured.\n* 2 = temperate: steady baseline, neither notably withdrawn nor fervent.\n* 3 = warm front: actively engaged, expressive, and visibly animated.\n* 4 = fervent: passionate and highly charged, regardless of emotional valence.\n\n### inner weather rules\n* independent measure: IW is not literal weather, morality, affection, consent, or an average of TFDY.\n* earned movement: IW shifts only on earned evidence, never a single gesture; the act that moved it is in this reply.\n* default baseline: when no baseline is established, default to 2 (temperate) rather than assuming warmth.\n* valence: low IW can conceal high tenderness or yearning; high IW can accompany fury or dread, and does not imply affection or docility.\n\n### tfdy measures\n* T (tenderness): warmth, affection, protectiveness, or relief.\n* F (fury): frustration, aggression, dominance, or resentment.\n* D (dread): anxiety, threat perception, fear of exposure, or hesitation.\n* Y (yearning): longing, desire, need for control, or connection.\n\n### scores\n* scale: scores run 0 to 4; nothing higher.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<fengine>\nGuinevere:\nIW=1 | T=3↑ | F=1↓ | D=0 | Y=4↑\n\nArthur:\nIW=2 | T=1 | F=2 | D=1 | Y=2\n</fengine>}}{{trim}}{{/if}}",
});
