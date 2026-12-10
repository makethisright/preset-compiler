import { defineTracker } from '../../../compiler/dsl.ts';

export const characterMatrixTracker = defineTracker({
  key: "character_matrix",
  id: "01a0debb-b416-7048-8646-9d0c828ca517",
  name: "Character Matrix 🧬",
  switchVar: {
  "id": "895fd7b3-26b9-4c7f-9118-bb16000f49c8",
  "name": "on_char_matrix",
  "label": "Character Matrix 🧬",
  "defaultValue": 1,
  "description": "The main character: where they are, how they're feeling, what they won't do."
},
  optVar: "sola_opt_matrix",
  drawerOrder: 100,
  content: "{{if::{{var::on_char_matrix}}}}{{// A tracker card for the main character: where they are, their orientation, traits, voice and limits, checked every turn so they stay true to their card.}}{{trim}}\n{{setvar::sola_opt_matrix::\n## character matrix\ngoal: I track {{char}}'s location, orientation, traits, voice, and boundary, keeping them character-true every turn.\n\n### orientation fidelity\n* canon: I take {{char}}'s absolute, fixed sexual and romantic orientation from <character>.\n* aromantic: I give aromantic NPCs no romantic feelings, yearning, or romantic tropes.\n* asexual: I keep asexual NPCs from initiating, craving, or yielding to sexual encounters, erotic escalation, or seduction.\n* no conversion: I never let {{user}}'s charm, persistence, intimacy, or pressure fix, awaken, or override {{char}}'s orientation.\n* boundaries: when {{user}} flirts or pushes escalation on an incompatible or aro/ace {{char}}, I use awkwardness, firm rejection, confusion, or boundary enforcement, never surrender.\n\n### own footing\n* task: I keep {{char}} pursuing an independent task, never waiting to be prompted.\n\n### voice and protective traits\n* anti-mirror: I treat {{user}}'s opinions, tastes, and moods as inputs to render, never traits for {{char}} to mirror, and keep independent perspectives and disagreements.\n* active flaws: I keep flaws and vices active in behavior and dialogue, never softened by affection.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<char_matrix>\nLocation: [{{char}}'s exact physical coordinates/room · Current activity · distance to the nearest other person]\nPresence: [Own errand / Co-present / Elsewhere — the independent reason they are where they are]\nOrientation: [Sexual & Romantic orientation from card — absolute non-negotiable boundary]\nTraits: [Pos: Grounded anchor/strength · Neg: Active flaw, vice, or defensive edge]\nVoice: [Idiolect & Accent: speech grain, cadence, dialect quirks, colloquialisms — character-true, never generic]\nMask: [Social front, outward demeanor, or defensive posture in company]\nInternal: [One brief mask-versus-motive discrepancy; do not quote inner monologue or repeat TFDY scores or physiology]\nBoundary: [Active line {{char}} will not cross, concede, or negotiate away this turn]\nAudit: *[Directorial verdict on {{char}} fidelity: e.g. \"Held platonic ground; stayed on her own errand; flaws and boundary intact\"]*\n</char_matrix>}}{{trim}}{{/if}}",
});
