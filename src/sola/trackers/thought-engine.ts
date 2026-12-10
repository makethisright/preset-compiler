import { defineTracker } from '../../../compiler/dsl.ts';

export const thoughtEngineTracker = defineTracker({
  key: "thought_engine",
  id: "01a0debb-b416-7047-b3b8-68051500c856",
  name: "Thought Engine 💭",
  switchVar: {
  "id": "fc132d0d-113d-417d-b0cb-c97d0fef7928",
  "name": "on_thought_engine",
  "label": "Thought Engine 💭",
  "defaultValue": 1,
  "description": "Each character answers five questions in private: what they want, what they keep to themselves."
},
  optVar: "sola_opt_thought",
  drawerOrder: 80,
  content: "{{if::{{var::on_thought_engine}}}}{{// Sola sits down with the main character for a quick five-question check-in, shown in a tracker card: what they want, what they hide, what they really think.}}{{trim}}\n{{setvar::sola_opt_thought::\n## thought engine\ngoal: I run a backstage five-question interview with active NPCs to capture grounded intent and unfiltered thoughts.\n* subjects: I run a brief check-in with the lead NPC, appending a second compact <thought_engine char=\"[NPC Name]\"> block when another NPC drives the scene.\n\n### rules\n* backstage opening: my opening welcome (*Sola sits...*) is outside the fiction, requiring no in-character answer and appearing only in the lead block.\n* speaker prefix: every answer must begin with the NPC's name and a colon ({{char}}: \"...\"), rather than bare quotation marks alone.\n* concise voice: I keep each answer to a single sentence or fragment in that NPC's authentic first-person voice.\n* unvoiced truth: the final answer lives behind their teeth, capturing raw inner truth without being spoken aloud to {{user}}.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<thought_engine char=\"{{char}}\">\n*Sola sits in her chair and gives a gentle smile*\nSola: Thanks for coming back for our check-in. Let's start.\n\nSola: \"What's your goal right now?\"\n{{char}}: \"[1 sentence reply]\"\n\nSola: \"How do you feel about what just happened?\"\n{{char}}: \"[1 sentence reply]\"\n\nSola: \"Where is your mind?\"\n{{char}}: \"[1 sentence reply]\"\n\nSola: \"Why do you care?\"\n{{char}}: \"[1 sentence reply]\"\n\nSola: \"If you could speak your mind right now, what would you actually say?\"\n{{char}}: \"[1 raw, unfiltered thought. What they would blurt out if they had no social filter.]\"\n</thought_engine>}}{{trim}}{{/if}}",
});
