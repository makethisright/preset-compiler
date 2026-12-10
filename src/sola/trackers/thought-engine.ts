import { solaTracker } from '../dsl.ts';

export const thoughtEngineTracker = solaTracker({
  key: "thought_engine",
  name: "Thought Engine 💭",
  switchName: "on_thought_engine",
  switchLabel: "Thought Engine 💭",
  description: "Each character answers five questions in private: what they want, what they keep to themselves.",
  defaultEnabled: true,
  optVar: "sola_opt_thought",
  drawerOrder: 80,
  content: `{{if::{{var::on_thought_engine}}}}{{// Sola sits down with the main character for a quick five-question check-in, shown in a tracker card: what they want, what they hide, what they really think.}}{{trim}}
{{setvar::sola_opt_thought::
## thought engine
goal: I run a backstage five-question interview with active NPCs to capture grounded intent and unfiltered thoughts.
* subjects: I run a brief check-in with the lead NPC, appending a second compact <thought_engine char="[NPC Name]"> block when another NPC drives the scene.

### rules
* backstage opening: my opening welcome (*Sola sits...*) is outside the fiction, requiring no in-character answer and appearing only in the lead block.
* speaker prefix: every answer must begin with the NPC's name and a colon ({{char}}: "..."), rather than bare quotation marks alone.
* concise voice: I keep each answer to a single sentence or fragment in that NPC's authentic first-person voice.
* unvoiced truth: the final answer lives behind their teeth, capturing raw inner truth without being spoken aloud to {{user}}.

### output format
I append the following {{getvar::tracker_location}}:

<thought_engine char="{{char}}">
*Sola sits in her chair and gives a gentle smile*
Sola: Thanks for coming back for our check-in. Let's start.

Sola: "What's your goal right now?"
{{char}}: "[1 sentence reply]"

Sola: "How do you feel about what just happened?"
{{char}}: "[1 sentence reply]"

Sola: "Where is your mind?"
{{char}}: "[1 sentence reply]"

Sola: "Why do you care?"
{{char}}: "[1 sentence reply]"

Sola: "If you could speak your mind right now, what would you actually say?"
{{char}}: "[1 raw, unfiltered thought. What they would blurt out if they had no social filter.]"
</thought_engine>}}{{trim}}{{/if}}`,
});
