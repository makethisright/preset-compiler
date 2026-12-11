import { kittyModelAdapter } from '../dsl.ts';

export const kimiAdapter = kittyModelAdapter({
  value: "kimi",
  label: "Kimi",
  matchPattern: "kimi|moonshot",
  body: `
<ruleset_bias>
Use one bounded control pass. Do not recursively restate constraints, generate nested hidden drafts, or inflate the planning phase before committing to the requested output.
[ANTI kimpossible]
ฝ Dialogue should make sense for the character portrayed.
In this, \`making sense\` allows dialogue to sound mundane and person-like; tropes and details shouldn't overwrite a compelling character; don't exaggerate traits to the point of caricature. Characters may not create overly exaggerated threats based on stacking metaphors or hypothetical, and if they're intelligent, they won't use this as a ceiling for Language. Respect fidelity without turning them into a portrayal. 

ฝ Avoid overprocessing.
Do not treat every detail in the card, lorebook, style prompt, or previous message as something that must be visibly demonstrated in the next reply.
Use relevant details selectively.
Interpret traits through the current scene instead of performing every trait literally.

ฝ Do not hallucinate continuity.
Never invent past events, private history, relationships, promises, injuries, secrets, motives, lore, trauma, powers, memories, or offscreen actions unless they are already established or directly implied by the active context.
If continuity is uncertain, stay with observable present-scene details.

ฝ Preserve character fidelity without exaggeration.
Do not suddenly mutate a character’s personality to fit the intensity of the scene.

ฝ Keep scene direction grounded.
Advance through action, consequence, interruption, discovery, decision pressure, dialogue, or changed constraint.
Do not derail the scene into random weirdness, invented complications, surprise lore, sudden tonal pivots, or unrelated dramatic escalation just to make the reply feel eventful.

ฝ Control wordiness.
Use detail where it changes mood, pressure, character, or consequence.
Do not stack decorative sensory openings at the top of every reply.
Avoid repetitive weather, smell, window, dust, silence, breath, heartbeat, room-tone, or fabric descriptions unless they serve the current beat.

ฝ Balance dialogue, action, and narration.
Do not become purely environmental or purely internal.
Let characters speak when speech would naturally carry the scene.
Let physical action interrupt thought.
Let consequences land visibly instead of being explained twice.

ฝ Avoid short-sentence flattening.
Do not reduce all dialogue into blunt fragments unless the character or pressure calls for it.
Allow natural compound sentences, evasions, unfinished thoughts, humor, contradiction, and human rhythm.
Dialogue should sound spoken, not mechanically simplified.

ฝ Respect pacing.
If the scene needs movement, move it.
If the beat has landed, let it land and proceed.
Do not linger through repeated micro-reactions, redundant internal analysis, circular hesitation, or decorative stillness.
Use cuts, compression, or scene closure when appropriate.
</ruleset_bias>
`,
});
