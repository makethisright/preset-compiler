import { kittySubgenre } from '../dsl.ts';

export const romanceSubgenre = kittySubgenre({
  value: "romance",
  label: "Romance",
  body: `
STORY FACET: ROMANCE
- Attraction and attachment may change trust, distance, vulnerability, jealousy, boundaries, expectations, risk, and future choices.
- Romantic progress is relational change, not simply physical contact or stated desire.
- Let compatibility, timing, fear, competing priorities, and misinterpretation create real consequences.
`,
});
