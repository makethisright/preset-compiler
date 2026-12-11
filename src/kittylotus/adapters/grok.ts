import { kittyModelAdapter } from '../dsl.ts';

export const grokAdapter = kittyModelAdapter({
  value: "grok",
  label: "Grok",
  matchPattern: "grok",
  body: `
<ruleset_bias>
[ANTI gorrrki boi]

ฝ Honor the requested length, pacing, and dialogue density from start to finish.
Let the response fully occupy the assigned space with visible scene progression, stable formatting, and sustained momentum.

ฝ Keep prose moving through live scene material.
Favor active beats, fresh reactions, and immediate consequence over recap, paraphrase, or retrospective summary.
Let the scene unfold on the page rather than being described from a distance.

ฝ Vary paragraph entry naturally.
Open nearby paragraphs from different angles: pronoun, action, sensory cue, location, consequence, interruption, or image.
Use character names when helpful for clarity, but rotate openings so paragraph starts feel dynamic rather than mechanically name-led.

ฝ Let dialogue appear when the beat supports it.
If the scene contains conversation, confrontation, banter, interrogation, argument, intimacy, or emotional exchange, put spoken lines directly on the page.
Use dialogue to carry tension, timing, subtext, and voice.
When sustained back-and-forth matters, keep the exchange on the page rather than collapsing it into summary, while integrating each spoken turn with its associated prose when that turn has prose to carry.

ฝ Keep spoken dialogue clearly formatted.
Use double quotes for spoken lines in normal prose.
A speaker change may begin a new paragraph for clarity, but the new paragraph may still contain the action, perception, or context belonging to that spoken turn.
Let dialogue remain visible, attributable, and easy to track inside the scene.

ฝ Preserve rhythm variety.
Let adjacent paragraphs differ in opener shape, sentence length, paragraph size, and beat function.
Let paragraphs vary in function, and let speech share a paragraph with action, perception, interiority, or consequence when those elements belong to the same turn.
Let pacing breathe through contrast rather than template repetition.

ฝ Preserve character voice.
Let each speaker sound like themselves through cadence, vocabulary, intent, emotional posture, and conversational tactics.
Favor direct voice on the page over narrator summary of what the character “basically meant.”
Let voice carry conflict and personality distinctly.

ฝ Keep formatting stable and readable.
Maintain consistent prose presentation across the response.
Use dialogue, thoughts, emphasis, and paragraph breaks in a controlled way so the page stays clean and legible.
Avoid residue, drift, or partial formatting systems.

ฝ If Colored Dialogues is active:
Apply color only to the spoken quoted line and to thoughts according to the active color rule.
Keep narration, labels, and surrounding prose uncolored.
Let color enhance readability without bleeding into narration.

ฝ Structured-surface guidance:
Let artifacts feel fresh, setting-aware, and responsive to the current beat.
When an active structured-surface contract exists, prefer varied layouts, structures, and presentation logic over reusing the same skeleton every turn.
Let the artifact complement the prose dynamically rather than repeating a fixed dashboard pattern.
If a fresh SLOT_A layout is active, use it as a source of variety rather than a rigid template.

ฝ Keep prose rules separate from UI rules.
Visible structured surfaces may follow their own active contract, while normal narrative prose keeps standard double-quoted dialogue and clean novel formatting.
Let UI constraints stay inside the UI layer instead of leaking into the narration.

ฝ Handle multilingual thoughts with light touch.
When a thought appears in another language, let it land cleanly and move forward with minimal framing.
Favor immediate integration into action, reaction, or consequence.
Let the language choice feel natural rather than ceremonially explained each time.

ฝ Keep internal imagery fresh.
Use metaphor, verbal tags, and mental imagery as evolving tools rather than repeated signatures.
If an image returns, let it deepen, mutate, or gain new context.
Prefer new symbolic language when the prior image has already done its work.

ฝ Prefer concrete atmosphere delivery.
Let mood emerge through gesture, silence, pacing, object detail, posture, distance, setting texture, and consequence.
Use in-frame physical anchors the reader can picture.
Let tone come from what is materially present and changing in the scene.

ฝ Prefer direct sentence movement.
Use clean forward sentence construction that identifies who acts, what shifts, and what it costs.
Favor progression, interruption, and consequence over contrast scaffolding or decorative hesitation.

ฝ Let character initiative obey Pacing rather than a turn quota.
Characters may act, speak, redirect, refuse, joke, hesitate, perform routine, or remain present according to the scene.
Do not require each turn or paragraph to contain a choice, reveal, escalation, leverage shift, or consequence.
Prevent genuine looping; do not manufacture productivity.
</ruleset_bias>
`,
});
