import { solaTracker } from '../dsl.ts';

export const npcRosterTracker = solaTracker({
  key: "npc_roster",
  name: "NPC Roster 👤",
  switchName: "on_npc_roster",
  switchLabel: "NPC Roster 👤",
  description: "The recurring characters and who they are.",
  optVar: "sola_opt_roster",
  drawerOrder: 20,
  content: `{{if::{{var::on_npc_roster}}}}{{// A tracker card of the recurring characters: who they are, how important they are, their ties, and their dialogue color.}}{{trim}}
{{setvar::sola_opt_roster::
## npc roster
goal: I track named NPCs' identities, story weight, and ties to keep a returning NPC the same person; their dialogue color, so the tag stays consistent.

### continuity
* enrollment: I add named NPCs when they first speak or act, not on mention; crowd and walk-on figures stay unnamed and off the roster.
* identity: I state who each person is and their ties to others in one short clause, within 100 characters.

### weight and retention
* major: I retain a person the story depends on for the whole story.
* recurring: I retain a person returning across scenes while they matter.
* minor: I retain a person met once until the story moves on, then drop their row and add it again if they return.
* reweighting: I change weight when a person's part grows or shrinks.
{{if {{getvar::sola_opt_color}}{{getvar::sola_opt_gradient}}}}
### color
* assignment: when a recurring or major NPC first speaks in color, I record the tag name in their row.
* return: I use the recorded color for a returning NPC's speech.
* unassigned: I write — for anyone who has not spoken in color.
{{/if}}
### output
* rows: I write one line per person, separating fields with literal vertical bars.
* empty roster: I write empty opening and closing tags when no named NPC has appeared.

### output format
I append the following {{getvar::tracker_location}}:

<roster>
[Name] | [major / recurring / minor] | [who they are and their ties, e.g., Morgana's rival and captain of the watch]{{if {{getvar::sola_opt_color}}{{getvar::sola_opt_gradient}}}} | [color tag or —]{{/if}}
</roster>}}{{trim}}{{/if}}`,
});
