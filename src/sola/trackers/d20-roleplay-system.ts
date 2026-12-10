import { solaTracker } from '../dsl.ts';

export const d20RoleplaySystemTracker = solaTracker({
  key: "d20_roleplay_system",
  name: "D20 Roleplay System 🏹",
  switchName: "on_d20_roleplay_system",
  switchLabel: "D20 Roleplay System 🏹",
  description: "Risky actions, a leap or a lockpick under fire, are decided by a dice roll you can see.",
  optVar: "sola_opt_arrow",
  role: "user",
  drawerOrder: 140,
  turnRoll: {
    guard: '{{getvar::sola_opt_arrow}}',
    label: 'Wind Roll for this turn',
    dice: '1d20',
  },
  content: `{{if::{{var::on_d20_roleplay_system}}}}{{// Risky physical actions (a leap, a parry, picking a lock under fire) are decided by a d20 roll you can see, and the prose follows the result. Everyday actions don't roll.}}
{{trim}}
{{setvar::sola_opt_arrow}}
## the wind's arrow
goal: when characters gamble on uncertain, high-stakes kinetic actions, the Wind decides the outcome and I make the prose respect it.

### kinetic mechanics
* kinetic triggers: active kinetic gambles only (leaping rooftops, heavy parries, lockpicking under fire, resisting toxins, diving through crossfire).
* auto-pass: mundane or conversational actions auto-pass. disregard the roll when no gamble was taken.
* the roll: this turn's Wind Roll is stated at the end of this prompt (apply a ±1 to ±3 modifier for context: leverage, mastery, injury, or weather).
* prose first: reflect the roll in the narrative before reporting the tag, letting the story respect the friction.

### difficulty tiers
* 7 or below (Wind Drift): failure or violent interception. character loses balance, drops gear, triggers alerts, or suffers setbacks with no retroactive bails.
* 8 to 14 (Grazing Shot): costly success where the attempt succeeds, but exacts an immediate physical or tactical toll.
* 15 or above (Bullseye): decisive hit; clean kinetic execution with full momentum.

### output format
I append the following {{getvar::tracker_location}}:

<arrow>
Gamble: [The risky attempt]
Trajectory: [Bullseye | Grazing Shot | Wind Drift]
Friction: [The physical price, tactical consequence, or environmental shift]
Sola: *[{{getvar::sola_personality}}]*
</arrow>{{/setvar}}{{trim}}{{/if}}`,
});
