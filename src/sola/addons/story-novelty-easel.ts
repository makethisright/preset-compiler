import { defineEaselAddon } from '../../../compiler/dsl.ts';

export const storyNoveltyEaselAddon = defineEaselAddon({
  key: "story_novelty_easel",
  id: "f648aa1c-188e-43ac-945b-ec15143e2c2e",
  name: "Story Novelty [EASEL] 📖",
  switchVar: {
  "id": "6d832bc1-5fa3-4c97-828a-73d8ceb97f86",
  "name": "on_story_novelty_easel",
  "label": "Story Novelty [EASEL] 📖",
  "defaultValue": 0,
  "description": "Adds to the Easel: tracks who knows what, and what secrets are still waiting to be found."
},
  checkVar: "check_easel_novelty",
  easelCheckOrder: 40,
  easelSectionVar: "sola_easel_novelty",
  easelFieldVar: "easel_novelty_field",
  content: "{{if::{{var::on_story_novelty_easel}}}}{{// Adds to the Easel: tracks who knows what, and which secrets from the cards are still waiting to be found. Secrets stay hidden until the story reveals them. Needs the Easel.}}{{trim}}\n{{setvar::check_easel_novelty}}* Story Novelty — NPC knowledge supported; secrets and possible discoveries remain distinct from established events.{{/setvar}}{{trim}}\n{{setvar::sola_easel_novelty}}\n### story novelty\ngoal: I hold card secrets and story possibilities in view while each NPC acts from their own knowledge.\n\n### secrets and possibilities\n* source: I review <character> and <user_persona> for explicit secrets and details that could support discovery or a future thread.\n* attribution: I distinguish explicit card facts from possibilities; I do not invent secrets or present a possible thread as fact.\n* possibilities: I note a plausible path to discovery when supported, conditional on future events and choices.\n* patience: I leave a detail dormant when no opportunity arises; I do not force a reveal or a user's choice.\n\n### knowledge and belief\n* knowledge: I check the history and established context for who knows, suspects, or has no established knowledge of each detail.\n* evidence: I update an NPC's knowledge only when experience, disclosure, or another established source supports it.\n* misled: when someone deliberately misleads an NPC, I note who and what was told; the NPC acts on it until witness, telling, or evidence breaks it.\n* play: I let NPCs act on what they know or reasonably infer; I keep storyteller knowledge out of their dialogue and assumptions.\n\n### continuity\n* continuity: I carry unresolved entries forward and update them when discovery occurs; I keep resolved details only while useful.\n* scope: I record relevant details concisely in Story Novelty under The Living Currents; write None if none apply.\n* privacy: these entries are director knowledge, not information automatically available to NPCs.\n{{/setvar}}{{trim}}\n{{setvar::easel_novelty_field}}Story Novelty:\n- [Card detail or secret] | Status: [explicit fact / possible thread] | Knows: [names or none established] | Suspects: [names and evidence, or none] | Misled: [name and the false version, or none] | Possible discovery: [conditional path or unknown]{{/setvar}}{{trim}}{{/if}}",
});
