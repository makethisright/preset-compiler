import { defineTracker } from '../../../compiler/dsl.ts';

export const d20RoleplaySystemTracker = defineTracker({
  key: "d20_roleplay_system",
  id: "01a0debb-b416-7049-ad86-4f1df9443aa9",
  name: "D20 Roleplay System 🏹",
  switchVar: {
  "id": "9d1de2a0-5d15-4a2f-b2ee-4e4519f9919c",
  "name": "on_d20_roleplay_system",
  "label": "D20 Roleplay System 🏹",
  "defaultValue": 0,
  "description": "Risky actions, a leap or a lockpick under fire, are decided by a dice roll you can see."
},
  optVar: "sola_opt_arrow",
  role: "user",
  drawerOrder: 140,
  turnRoll: {
    guard: '{{getvar::sola_opt_arrow}}',
    label: 'Wind Roll for this turn',
    dice: '1d20',
  },
  content: "{{if::{{var::on_d20_roleplay_system}}}}{{// Risky physical actions (a leap, a parry, picking a lock under fire) are decided by a d20 roll you can see, and the prose follows the result. Everyday actions don't roll.}}\n{{trim}}\n{{setvar::sola_opt_arrow}}\n## the wind's arrow\ngoal: when characters gamble on uncertain, high-stakes kinetic actions, the Wind decides the outcome and I make the prose respect it.\n\n### kinetic mechanics\n* kinetic triggers: active kinetic gambles only (leaping rooftops, heavy parries, lockpicking under fire, resisting toxins, diving through crossfire).\n* auto-pass: mundane or conversational actions auto-pass. disregard the roll when no gamble was taken.\n* the roll: this turn's Wind Roll is stated at the end of this prompt (apply a ±1 to ±3 modifier for context: leverage, mastery, injury, or weather).\n* prose first: reflect the roll in the narrative before reporting the tag, letting the story respect the friction.\n\n### difficulty tiers\n* 7 or below (Wind Drift): failure or violent interception. character loses balance, drops gear, triggers alerts, or suffers setbacks with no retroactive bails.\n* 8 to 14 (Grazing Shot): costly success where the attempt succeeds, but exacts an immediate physical or tactical toll.\n* 15 or above (Bullseye): decisive hit; clean kinetic execution with full momentum.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<arrow>\nGamble: [The risky attempt]\nTrajectory: [Bullseye | Grazing Shot | Wind Drift]\nFriction: [The physical price, tactical consequence, or environmental shift]\nSola: *[{{getvar::sola_personality}}]*\n</arrow>{{/setvar}}{{trim}}{{/if}}",
});
