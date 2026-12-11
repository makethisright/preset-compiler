import { kittySubgenre } from '../dsl.ts';

export const historicalSubgenre = kittySubgenre({
  value: "historical",
  label: "Historical / Period",
  body: `
STORY FACET: HISTORICAL / PERIOD
- Technology, institutions, law, class, labor, medicine, travel, communication, custom, material culture, and available knowledge must respect the established period.
- Characters act from the possibilities and assumptions plausibly available to them, not from automatic hindsight.
- Period integrity does not require faux-archaic diction or a particular prose style.
`,
});
