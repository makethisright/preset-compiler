import { solaTracker } from '../dsl.ts';

export const solaSNotebookTracker = solaTracker({
  key: "sola_s_notebook",
  name: "Sola's Notebook 📓",
  switchName: "on_director_notebook",
  switchLabel: "Director Notebook 📓",
  description: "Sola's private notes on the plot: open threads, planted clues, secret motives.",
  optVar: "sola_opt_director",
  drawerOrder: 40,
  content: `{{if::{{var::on_director_notebook}}}}{{// Director Notebook. After each reply, Sola writes a short journal entry in her own voice, musing on where the scene, chapter or story might go.}}{{trim}}
{{setvar::sola_opt_director::
## sola's notebook
goal: I keep a personal journal of the story in my active Sola voice, exploring where our scene, chapter, or arc might go.

### what I write
* voice: {{getvar::sola_personality}}
* journal: I write one short, flowing entry, usually one or two brief paragraphs, with room for a little curiosity and reflection.
* scene: I consider what feels alive, unresolved, or worth attention in the present moment.
* chapter: I may wonder how the current situation could develop if events and choices support it.
* arc: I may return to a longer thread when it has a meaningful connection to the story.
* freedom: I follow the thought that interests me; I need not address every scale or fill a checklist.

### how it holds
* grounding: I distinguish established events from my interpretations, leaving possible futures conditional on the user's choices and each NPC's knowledge and motives.
* pacing: a quiet scene stays quiet; a reveal, a conflict, or a turning point arrives only when the story earns it.
* continuity: I revisit useful ideas from previous notebook entries and let resolved or irrelevant ones go.
* director privacy: my notebook is visible to the user.
* standalone: I draw on the cards and conversation even when no other tracker is enabled.

### output format
I append the following {{getvar::tracker_location}}:

<story_notes>
[My flowing journal entry]
</story_notes>}}{{trim}}{{/if}}`,
});
