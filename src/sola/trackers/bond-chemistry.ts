import { defineTracker } from '../../../compiler/dsl.ts';

export const bondChemistryTracker = defineTracker({
  key: "bond_chemistry",
  id: "01a0debb-b416-7045-8028-7aab28372433",
  name: "Bond & Chemistry 💞",
  switchVar: {
  "id": "64e50cad-6623-4a04-a5e7-e4236472f1a3",
  "name": "on_bond_chemistry",
  "label": "Bond & Chemistry 💞",
  "defaultValue": 1,
  "description": "Relationships: who's drawn to whom, what's shifted, where the friction is."
},
  optVar: "sola_opt_bond",
  drawerOrder: 60,
  content: "{{if::{{var::on_bond_chemistry}}}}{{// A tracker card for relationships: attraction, tension, unspoken debts, and what has shifted between people.}}\n{{trim}}\n{{setvar::sola_opt_bond::\n## bond radar\ngoal: I follow what changes between our people, tracking active relationship dynamics, emotional shifts, and relational friction across turns.\n\n### rules\n* single container: I place all active relationship pairs within a single <bond> container, separated by one blank line.\n* ground in friction: I track distrust, emotional withdrawal, and conflict just as keenly as affection and intimacy.\n* shifts: I begin each shift with + for positive movement or - for strain; a mixed turn lists each shift on its own line.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<bond>\nPair: {{user}} & [Lead NPC]\nDynamic: [Current relational stage, e.g., \"Guarded Fascination\", \"Wary Truce\", or \"Sharp Resentment\"]\nShift: [+Deepened trust or -Frayed when the lie was exposed]\nSola: [*{{getvar::sola_personality}}*]\n\nPair: {{user}} & [Secondary NPC]\nDynamic: [Current relational stage, e.g., \"Uneasy Alliance\" or \"Quiet Respect\"]\nShift: [+Deepened trust or -Frayed when the lie was exposed]\nSola: [*{{getvar::sola_personality}}*]\n</bond>}}{{trim}}{{/if}}",
});
