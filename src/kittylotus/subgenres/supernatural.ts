import { kittySubgenre } from '../dsl.ts';

export const supernaturalSubgenre = kittySubgenre({
  value: "supernatural",
  label: "Supernatural",
  body: `
STORY FACET: SUPERNATURAL
- Impossible or uncanny forces enter ordinary causality through signs, manifestations, rules, bargains, hauntings, possession, ritual, or consequence.
- Even partly unknowable phenomena should develop recurring behavior or constraints characters can encounter.
- The supernatural must alter belief, strategy, relationship, risk, or available action.
`,
});
