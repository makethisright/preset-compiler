import { defineTracker } from '../../../compiler/dsl.ts';

export const npcRosterTracker = defineTracker({
  key: "npc_roster",
  id: "01a1a2fd-3d40-7000-96bf-4fcec966d5ec",
  name: "NPC Roster 👤",
  switchVar: {
  "id": "432d5b95-46b8-4d39-a567-47e6fb0ca994",
  "name": "on_npc_roster",
  "label": "NPC Roster 👤",
  "defaultValue": 0,
  "description": "The recurring characters and who they are."
},
  optVar: "sola_opt_roster",
  drawerOrder: 20,
  content: "{{if::{{var::on_npc_roster}}}}{{// A tracker card of the recurring characters: who they are, how important they are, their ties, and their dialogue color.}}{{trim}}\n{{setvar::sola_opt_roster::\n## npc roster\ngoal: I track named NPCs' identities, story weight, and ties to keep a returning NPC the same person; their dialogue color, so the tag stays consistent.\n\n### continuity\n* enrollment: I add named NPCs when they first speak or act, not on mention; crowd and walk-on figures stay unnamed and off the roster.\n* identity: I state who each person is and their ties to others in one short clause, within 100 characters.\n\n### weight and retention\n* major: I retain a person the story depends on for the whole story.\n* recurring: I retain a person returning across scenes while they matter.\n* minor: I retain a person met once until the story moves on, then drop their row and add it again if they return.\n* reweighting: I change weight when a person's part grows or shrinks.\n{{if {{getvar::sola_opt_color}}{{getvar::sola_opt_gradient}}}}\n### color\n* assignment: when a recurring or major NPC first speaks in color, I record the tag name in their row.\n* return: I use the recorded color for a returning NPC's speech.\n* unassigned: I write — for anyone who has not spoken in color.\n{{/if}}\n### output\n* rows: I write one line per person, separating fields with literal vertical bars.\n* empty roster: I write empty opening and closing tags when no named NPC has appeared.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<roster>\n[Name] | [major / recurring / minor] | [who they are and their ties, e.g., Morgana's rival and captain of the watch]{{if {{getvar::sola_opt_color}}{{getvar::sola_opt_gradient}}}} | [color tag or —]{{/if}}\n</roster>}}{{trim}}{{/if}}",
});
