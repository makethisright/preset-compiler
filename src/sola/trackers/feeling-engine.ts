import { solaTracker } from '../dsl.ts';

export const feelingEngineTracker = solaTracker({
  key: "feeling_engine",
  name: "Feeling Engine 📊",
  switchName: "on_feeling_engine",
  switchLabel: "Feeling Engine 📊",
  description: "Each character's mood: what they show and what they actually feel.",
  defaultEnabled: true,
  optVar: "sola_opt_fengine",
  drawerOrder: 70,
  content: `{{if::{{var::on_feeling_engine}}}}{{// A tracker card for each character's mood. Inner Weather (0–4) shows how open or guarded they seem, not whether they are good or happy; Tenderness, Fury, Dread and Yearning show what they feel underneath.}}
{{trim}}
{{setvar::sola_opt_fengine::
## feeling engine
goal: I track each active NPC's outward emotional temperature (IW) and internal emotional vectors (TFDY).
* subjects: I evaluate the lead NPC and any secondary NPC whose choices materially drive this turn.

### inner weather scale
* 0 = frostbound: defensive, closed, and emotionally withdrawn.
* 1 = cool: guarded, contained, and measured.
* 2 = temperate: steady baseline, neither notably withdrawn nor fervent.
* 3 = warm front: actively engaged, expressive, and visibly animated.
* 4 = fervent: passionate and highly charged, regardless of emotional valence.

### inner weather rules
* independent measure: IW is not literal weather, morality, affection, consent, or an average of TFDY.
* earned movement: IW shifts only on earned evidence, never a single gesture; the act that moved it is in this reply.
* default baseline: when no baseline is established, default to 2 (temperate) rather than assuming warmth.
* valence: low IW can conceal high tenderness or yearning; high IW can accompany fury or dread, and does not imply affection or docility.

### tfdy measures
* T (tenderness): warmth, affection, protectiveness, or relief.
* F (fury): frustration, aggression, dominance, or resentment.
* D (dread): anxiety, threat perception, fear of exposure, or hesitation.
* Y (yearning): longing, desire, need for control, or connection.

### scores
* scale: scores run 0 to 4; nothing higher.

### output format
I append the following {{getvar::tracker_location}}:

<fengine>
Guinevere:
IW=1 | T=3↑ | F=1↓ | D=0 | Y=4↑

Arthur:
IW=2 | T=1 | F=2 | D=1 | Y=2
</fengine>}}{{trim}}{{/if}}`,
});
