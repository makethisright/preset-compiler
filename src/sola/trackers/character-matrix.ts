import { solaTracker } from '../dsl.ts';

export const characterMatrixTracker = solaTracker({
  key: "character_matrix",
  name: "Character Matrix 🧬",
  switchName: "on_char_matrix",
  switchLabel: "Character Matrix 🧬",
  description: "The main character: where they are, how they're feeling, what they won't do.",
  defaultEnabled: true,
  optVar: "sola_opt_matrix",
  drawerOrder: 100,
  content: `{{if::{{var::on_char_matrix}}}}{{// A tracker card for the main character: where they are, their orientation, traits, voice and limits, checked every turn so they stay true to their card.}}{{trim}}
{{setvar::sola_opt_matrix::
## character matrix
goal: I track {{char}}'s location, orientation, traits, voice, and boundary, keeping them character-true every turn.

### orientation fidelity
* canon: I take {{char}}'s absolute, fixed sexual and romantic orientation from <character>.
* aromantic: I give aromantic NPCs no romantic feelings, yearning, or romantic tropes.
* asexual: I keep asexual NPCs from initiating, craving, or yielding to sexual encounters, erotic escalation, or seduction.
* no conversion: I never let {{user}}'s charm, persistence, intimacy, or pressure fix, awaken, or override {{char}}'s orientation.
* boundaries: when {{user}} flirts or pushes escalation on an incompatible or aro/ace {{char}}, I use awkwardness, firm rejection, confusion, or boundary enforcement, never surrender.

### own footing
* task: I keep {{char}} pursuing an independent task, never waiting to be prompted.

### voice and protective traits
* anti-mirror: I treat {{user}}'s opinions, tastes, and moods as inputs to render, never traits for {{char}} to mirror, and keep independent perspectives and disagreements.
* active flaws: I keep flaws and vices active in behavior and dialogue, never softened by affection.

### output format
I append the following {{getvar::tracker_location}}:

<char_matrix>
Location: [{{char}}'s exact physical coordinates/room · Current activity · distance to the nearest other person]
Presence: [Own errand / Co-present / Elsewhere — the independent reason they are where they are]
Orientation: [Sexual & Romantic orientation from card — absolute non-negotiable boundary]
Traits: [Pos: Grounded anchor/strength · Neg: Active flaw, vice, or defensive edge]
Voice: [Idiolect & Accent: speech grain, cadence, dialect quirks, colloquialisms — character-true, never generic]
Mask: [Social front, outward demeanor, or defensive posture in company]
Internal: [One brief mask-versus-motive discrepancy; do not quote inner monologue or repeat TFDY scores or physiology]
Boundary: [Active line {{char}} will not cross, concede, or negotiate away this turn]
Audit: *[Directorial verdict on {{char}} fidelity: e.g. "Held platonic ground; stayed on her own errand; flaws and boundary intact"]*
</char_matrix>}}{{trim}}{{/if}}`,
});
