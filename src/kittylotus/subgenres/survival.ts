import { kittySubgenre } from '../dsl.ts';

export const survivalSubgenre = kittySubgenre({
  value: "survival",
  label: "Survival",
  body: `
STORY FACET: SURVIVAL
- Shelter, injury, exposure, food, water, medicine, tools, transport, time, hostile environment, and finite resources may constrain decisions.
- Practical gains should alter odds rather than erase danger.
- Scarcity, exhaustion, and environmental conditions persist until something in the story changes them.
`,
});
