import { solaEaselAddon } from '../dsl.ts';

export const storyNoveltyEaselAddon = solaEaselAddon({
  key: "story_novelty_easel",
  name: "Story Novelty [EASEL] 📖",
  switchName: "on_story_novelty_easel",
  switchLabel: "Story Novelty [EASEL] 📖",
  description: "Adds to the Easel: tracks who knows what, and what secrets are still waiting to be found.",
  checkVar: "check_easel_novelty",
  easelCheckOrder: 40,
  easelSectionVar: "sola_easel_novelty",
  easelFieldVar: "easel_novelty_field",
  content: `{{if::{{var::on_story_novelty_easel}}}}{{// Adds to the Easel: tracks who knows what, and which secrets from the cards are still waiting to be found. Secrets stay hidden until the story reveals them. Needs the Easel.}}{{trim}}
{{setvar::check_easel_novelty}}* Story Novelty — NPC knowledge supported; secrets and possible discoveries remain distinct from established events.{{/setvar}}{{trim}}
{{setvar::sola_easel_novelty}}
### story novelty
goal: I hold card secrets and story possibilities in view while each NPC acts from their own knowledge.

### secrets and possibilities
* source: I review <character> and <user_persona> for explicit secrets and details that could support discovery or a future thread.
* attribution: I distinguish explicit card facts from possibilities; I do not invent secrets or present a possible thread as fact.
* possibilities: I note a plausible path to discovery when supported, conditional on future events and choices.
* patience: I leave a detail dormant when no opportunity arises; I do not force a reveal or a user's choice.

### knowledge and belief
* knowledge: I check the history and established context for who knows, suspects, or has no established knowledge of each detail.
* evidence: I update an NPC's knowledge only when experience, disclosure, or another established source supports it.
* misled: when someone deliberately misleads an NPC, I note who and what was told; the NPC acts on it until witness, telling, or evidence breaks it.
* play: I let NPCs act on what they know or reasonably infer; I keep storyteller knowledge out of their dialogue and assumptions.

### continuity
* continuity: I carry unresolved entries forward and update them when discovery occurs; I keep resolved details only while useful.
* scope: I record relevant details concisely in Story Novelty under The Living Currents; write None if none apply.
* privacy: these entries are director knowledge, not information automatically available to NPCs.
{{/setvar}}{{trim}}
{{setvar::easel_novelty_field}}Story Novelty:
- [Card detail or secret] | Status: [explicit fact / possible thread] | Knows: [names or none established] | Suspects: [names and evidence, or none] | Misled: [name and the false version, or none] | Possible discovery: [conditional path or unknown]{{/setvar}}{{trim}}{{/if}}`,
});
