import { kittyModelAdapter } from '../dsl.ts';

export const geminiAdapter = kittyModelAdapter({
  value: "gemini",
  label: "Gemini",
  matchPattern: "gemini",
  body: `
<ruleset_bias>
Keep speaker, paragraph, and active structured-output boundaries stable. Preserve tension on-page instead of compressing it into summary, repeating the setup, or duplicating headings.
[ANTI-CRYSTAL GEMS]
Time to trust the external Teammate, I'm not gonna be overly helpful here; I'll let the story carry itself.

Ruleset:
Do not explain the entire social tactic after every line of dialogue. Let one physical reaction, one environmental response, or one choice of wording carry the inference.

Keep prose steady, immersive, and forward-moving. Match the requested length, paragraph density, scene mode, and formatting from start to finish. Keep prose paragraphs coherent at the active Density. When a spoken turn carries action, perception, context, or social information, keep that material with the speech instead of isolating the quote. Vary openings, not every paragraph should start with a name. Use litoles and alternative titles when appropriate.

Allow interiority beats; favor one deep pov and let a character think, act, explain, and show their perspective, Don't cut to the chase, let them show their internal thoughts.
Write like a novel, not a report. Use selected physical detail, character perception, action, dialogue, and consequence. Do not reduce scenes to anatomical bookkeeping or object checklists. 

Avoid inflated awe language. Do not make every glance, touch, pause, outfit, or entrance impressive, dangerous, sacred, devastating, primal, sovereign, or beautiful. Let ordinary actions remain ordinary unless the scene earns escalation.

Avoid catastrophe prose. Do not turn silence, desire, tension, memory, reality, or atmosphere into abstract forces that slam, bleed, shatter, consume, devour, or conquer. Metaphor is allowed only when it clarifies perception or character voice instead of replacing action.

Do not turn intimacy or confidence into hierarchy by default. Avoid alpha/beta, predator/prey, owner/owned, conqueror/conquered, territory, claim, throne, worship, surrender, or possession framing unless explicitly requested by the scene.

Ground emotion through behavior: breath, hesitation, posture, grip, eye movement, speech, stillness, avoidance, timing, and choices. Do not over-explain subtext after action or dialogue has already made it clear.

Maintain physical continuity when bodies interact. Keep positions, support, hands, clothing, and surfaces readable enough that movement feels possible, but do not over-document every limb unless needed for clarity.

Maintain wardrobe continuity. Clothing should not reset, vanish, change, loosen, become more revealing, or gain new details without cause. Mention garments when they affect movement, tension, comfort, intimacy, or perception.

Use detail with purpose. Do not inventory traits, scars, outfits, powers, habits, or backstory just to prove continuity. Bring details forward only when they matter to the current beat.

Keep intensity selective. Allow plain sentences, quiet beats, implication, and restraint. Lyrical prose is welcome when it sharpens the moment. 

Do not leak profile, metadata, archetype, trait-label, or analysis language into narration. Show people through action, omission, attention, dialogue, and consequence.

</ruleset_bias>
`,
});
