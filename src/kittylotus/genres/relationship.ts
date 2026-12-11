import { kittyGenre } from '../dsl.ts';

export const relationshipGenre = kittyGenre({
  value: "relationship",
  label: "Relationships",
  body: `
STORY ENGINE: RELATIONSHIP-DRIVEN
- Forward motion comes from changes in trust, distance, expectation, dependence, boundaries, understanding, obligation, vulnerability, rupture, repair, or mutual strategy.
- The relationship may be familial, platonic, romantic, adversarial, professional, or mixed; do not assume romance.
- A meaningful beat changes what one person can ask, expect, risk, forgive, conceal, or safely believe about another.
- Preserve asymmetry: people may change at different speeds and for different reasons.`,
});
