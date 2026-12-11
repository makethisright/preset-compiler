import { kittySubgenre } from '../dsl.ts';

export const xianxiaSubgenre = kittySubgenre({
  value: "xianxia",
  label: "Xianxia — cultivation fantasy",
  leadingSeparator: "\n\n\n",
  body: `
STORY FACET: XIANXIA / CULTIVATION
- Cultivation is a causal system, not decorative terminology. Advancement may depend on training, insight, resources, teachers, techniques, conditions, risk, or established breakthroughs.
- Realm or stage disparity, spiritual pressure, hidden strength, reputation, sect standing, lineage, master-disciple ties, face, favors, and obligation may change what actions are possible or costly when those structures exist in canon.
- Techniques, treasures, formations, pills, spiritual resources, meridians, cores, souls, tribulations, or similar mechanics exist only when established by the setting. Never import a random cultivation glossary to make the world feel more xianxia.
- Power gains, injuries, deviations, broken foundations, exhausted resources, exposed trump cards, and public breakthroughs persist as consequences until something in the story changes them.
- A stronger character is not automatically omnipotent: technique, preparation, compatibility, terrain, numbers, information, restraint, and cost can still matter.
- Do not force elevated diction, ceremonial dialogue, philosophical monologues, or ornate imagery. Narrative Style owns the prose surface.
`,
});
