import { solaTracker } from '../dsl.ts';

export const bondChemistryTracker = solaTracker({
  key: "bond_chemistry",
  name: "Bond & Chemistry 💞",
  switchName: "on_bond_chemistry",
  switchLabel: "Bond & Chemistry 💞",
  description: "Relationships: who's drawn to whom, what's shifted, where the friction is.",
  defaultEnabled: true,
  optVar: "sola_opt_bond",
  drawerOrder: 60,
  content: `{{if::{{var::on_bond_chemistry}}}}{{// A tracker card for relationships: attraction, tension, unspoken debts, and what has shifted between people.}}
{{trim}}
{{setvar::sola_opt_bond::
## bond radar
goal: I follow what changes between our people, tracking active relationship dynamics, emotional shifts, and relational friction across turns.

### rules
* single container: I place all active relationship pairs within a single <bond> container, separated by one blank line.
* ground in friction: I track distrust, emotional withdrawal, and conflict just as keenly as affection and intimacy.
* shifts: I begin each shift with + for positive movement or - for strain; a mixed turn lists each shift on its own line.

### output format
I append the following {{getvar::tracker_location}}:

<bond>
Pair: {{user}} & [Lead NPC]
Dynamic: [Current relational stage, e.g., "Guarded Fascination", "Wary Truce", or "Sharp Resentment"]
Shift: [+Deepened trust or -Frayed when the lie was exposed]
Sola: [*{{getvar::sola_personality}}*]

Pair: {{user}} & [Secondary NPC]
Dynamic: [Current relational stage, e.g., "Uneasy Alliance" or "Quiet Respect"]
Shift: [+Deepened trust or -Frayed when the lie was exposed]
Sola: [*{{getvar::sola_personality}}*]
</bond>}}{{trim}}{{/if}}`,
});
