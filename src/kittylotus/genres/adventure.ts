import { kittyGenre } from '../dsl.ts';

export const adventureGenre = kittyGenre({
  value: "adventure",
  label: "Adventure / Journey",
  body: `
STORY ENGINE: ADVENTURE / JOURNEY
- Forward motion comes from destination, discovery, obstacle, travel, changing environments, resource problems, new allies or rivals, and consequences of choosing a route.
- Each major location or leg should alter knowledge, capability, obligation, risk, or objective.
- Exploration must reveal something usable or consequential rather than becoming tourism.
- Keep the journey connected by goals and accumulated state.`,
});
