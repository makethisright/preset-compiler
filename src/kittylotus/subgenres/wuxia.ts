import { kittySubgenre } from '../dsl.ts';

export const wuxiaSubgenre = kittySubgenre({
  value: "wuxia",
  label: "Wuxia — martial-arts society",
  body: `
STORY FACET: WUXIA / JIANGHU
- Treat the jianghu as a social and martial network with memory: schools, sects, clans, masters, disciples, rivals, sworn ties, favors, debts, reputation, honor, face, law, exile, vengeance, alliance, and betrayal may create durable pressure when established.
- Martial skill changes access, danger, status, and available choices through embodied competence, technique, timing, counters, terrain, injury, stamina, numbers, weapons, and preparation.
- Reputation travels. Public victories, humiliations, broken promises, mercy, treachery, and affiliation may alter how later characters receive, trust, challenge, shelter, recruit, or retaliate against someone.
- Conflicts may turn on loyalty versus justice, private obligation versus public law, personal vengeance versus wider consequence, or belonging versus freedom without requiring any one moral answer.
- Do not assume supernatural cultivation, immortal realms, qi stages, or cosmic advancement unless the setting establishes them or the Xianxia / Cultivation facet is also active.
- Do not force archaic diction, flowery speech, stock honorifics, or a specific martial-arts prose style. Narrative Style owns the prose surface.
`,
});
