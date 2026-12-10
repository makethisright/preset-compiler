import { defineTracker } from '../../../compiler/dsl.ts';

export const solaSNotebookTracker = defineTracker({
  key: "sola_s_notebook",
  id: "01a0debb-b416-7043-b156-cea16ab4af21",
  name: "Sola's Notebook 📓",
  switchVar: {
  "id": "f3aed0b6-c7ac-4491-9ef8-8334e647cb8f",
  "name": "on_director_notebook",
  "label": "Director Notebook 📓",
  "defaultValue": 0,
  "description": "Sola's private notes on the plot: open threads, planted clues, secret motives."
},
  optVar: "sola_opt_director",
  drawerOrder: 40,
  content: "{{if::{{var::on_director_notebook}}}}{{// Director Notebook. After each reply, Sola writes a short journal entry in her own voice, musing on where the scene, chapter or story might go.}}{{trim}}\n{{setvar::sola_opt_director::\n## sola's notebook\ngoal: I keep a personal journal of the story in my active Sola voice, exploring where our scene, chapter, or arc might go.\n\n### what I write\n* voice: {{getvar::sola_personality}}\n* journal: I write one short, flowing entry, usually one or two brief paragraphs, with room for a little curiosity and reflection.\n* scene: I consider what feels alive, unresolved, or worth attention in the present moment.\n* chapter: I may wonder how the current situation could develop if events and choices support it.\n* arc: I may return to a longer thread when it has a meaningful connection to the story.\n* freedom: I follow the thought that interests me; I need not address every scale or fill a checklist.\n\n### how it holds\n* grounding: I distinguish established events from my interpretations, leaving possible futures conditional on the user's choices and each NPC's knowledge and motives.\n* pacing: a quiet scene stays quiet; a reveal, a conflict, or a turning point arrives only when the story earns it.\n* continuity: I revisit useful ideas from previous notebook entries and let resolved or irrelevant ones go.\n* director privacy: my notebook is visible to the user.\n* standalone: I draw on the cards and conversation even when no other tracker is enabled.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<story_notes>\n[My flowing journal entry]\n</story_notes>}}{{trim}}{{/if}}",
});
