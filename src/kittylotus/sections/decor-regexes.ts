import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { kittySlots, renderSocialOrGuard, renderSocialPlatformBranches } from '../dsl.ts';

const SOCIAL_RESOLVER_TEMPLATE = `{{trim}}
{{.kl_swarm_social = 0}}
{{.kl_swarm_reuse = 0}}
{{if::{{var::KL_SWARM_STUDIO}}}}
{{if::{{var::KL_SWARM_FEATURES::ison::social}}}}{{.kl_swarm_social = 1}}{{/if}}
{{if::{{var::KL_SWARM_FEATURES::ison::reuse}}}}{{.kl_swarm_reuse = 1}}{{/if}}
{{/if}}
{{if::__SOCIAL_RESOLVER_GUARD__}}
<social_message_governor>
[SHARED SOCIAL CONTRACT]
Social payloads are in-world records, not mandatory output. Use only selected platforms genuinely present in this scene/request; otherwise output none. Keep each platform in its own payload and shell, in encounter order. Never nest shells or duplicate an event/media except for established quotation, cross-post, repost, screenshot, or forwarding.

Do not invent access, membership, accounts, history, metrics, communications, platform events, statuses, or audience knowledge. Characters may lie in-world, but false claims remain theirs. Preserve authorship, chronology, visibility, editing/deletion, delivery/read state, and platform constraints. Do not repeat spoken dialogue as a post/message unless actually copied or quoted. Each platform's contract below binds: omit unused optional fields AND both tags.

[MEDIA — ALL PLATFORMS]
Media must be something the fictional sender could photograph, capture, create, possess, receive, access, forward, repost, or knowingly fabricate. Depict only what their camera/device/access and chosen or accidental exposure permit. Respect framing, crops, edits, compression, metadata, and omissions when relevant.
Existing media: use only an exact URL supplied or established in context that the sender can actually use and that points directly to the intended image/GIF. Absolute HTTPS only; never invent/autocomplete URLs, placeholders, endpoints, javascript:, data:, or blob:. Give truthful concise visible alt text. Existing media URLs work regardless of Swarm settings. Never combine an existing URL with a fresh request in the same item.
{{if::{{.kl_swarm_social}}}}
Fresh Swarm media: keep exactly one complete <swarm-image> request INSIDE its owning item, in [attachment] for Discord/Phone or [media] for Instagram/Twitter/Tumblr/Twitch. Never place it beside/after the item, in text, or in an unrelated post. Each distinct fresh image uses a unique semantic slot and counts toward the response's Swarm request count; never create social activity to fill a count. Set character="none" for scenes, objects, documents, screenshots, etc. without the active character; persona="active" ONLY if the CORE is actually depicted. Choose aspect by depicted image: 4:3 standard photo, 3:4 portrait, 16:9 wide capture, 9:16 phone capture/story; platform-specific requirements below override. A fresh request must have an accurate alt and describe media its owner actually publishes/sends.
{{/if}}
Suggested responses/actions are UNSENT possibilities, not completed CORE choices; offer only plausible actions with actual account access. All output tags below are literal contract markers.

__SOCIAL_PLATFORM_BRANCHES__

</social_message_governor>
{{/if}}
{{/trim}}`;

export function decorRegexesSection(socialPlatforms: Plugin[]): Plugin {
  return definePlugin('section:decor_regexes', (ctx) => {
  const g = ctx.group({
    key: "decor_regexes",
    name: "┆✧ ━━DECOR & INTERACTION REGEXES━━",
    savedChildEnabled: true,
    variables: [
      {
          name: "KL_TEXTUAL_FORM",
          label: "Text Layout",
          type: "select",
          defaultOption: "off",
          description: "Ordinary prose, fragmented text, or styled documents and notes.",
          options: [{"label":"Off","value":"off"},{"label":"Adaptive — follow existing formatting","value":"adaptive"},{"label":"Continuous prose","value":"continuous"},{"label":"Fragments & deliberate breaks","value":"fragmented"},{"label":"[REGEX]  Documents & records","value":"documentary"},{"label":"[REGEX]  Annotations & layered text ","value":"layered"},{"label":"[REGEX] Letters, notes & physical layouts ","value":"spatial"}],
        },
      {
          name: "KL_BRANCH_MODE",
          label: "Next-Action Choices (CYOA)",
          type: "select",
          defaultOption: "off",
          description: "Adds clickable next-action choices. Styled modes use the bundled regexes.",
          options: [{"label":"Off","value":"off"},{"label":"[REGEX] Single Character","value":"regex"},{"label":"[REGEX] Multi Character","value":"multi_regex"},{"label":"[HTML] Short choices","value":"short"},{"label":"[HTML] Detailed choices","value":"extended"}],
        },
      {
          name: "KL_CHAPTER_MODE",
          label: "Chapter Header",
          type: "select",
          defaultOption: "off",
          description: "Adds a chapter heading.",
          options: [{"label":"Off","value":"off"},{"label":"[REGEX] chapter heading","value":"regex"},{"label":"Plain text chapter heading","value":"text"}],
        },
      {
          name: "KL_WEATHER_HEADER",
          label: "Weather Header",
          type: "switch",
          defaultValue: 0,
          description: "Adds a styled location, time and weather header.",
        },
      {
          name: "KL_SOCIAL_MODE",
          label: "Social Formats",
          type: "multiselect",
          defaultValue: [],
          description: "Choose eligible social surfaces when materially present in the scene: Discord, phone/iMessage, Instagram, classic Twitter, Tumblr and Twitch.",
          separator: ",",
          options: (rt) => rt.read(kittySlots.socialPlatforms).map((p) => ({ label: p.label, value: p.value })),
        },
      {
          name: "KL_SOCIAL_SHELL",
          label: "↳ Show the Full Phone or Feed",
          type: "switch",
          defaultValue: 0,
          description: "Show platform framing when present: Discord channel, phone thread, Instagram feed, Twitter timeline, Tumblr phone/desktop dashboard, or Twitch desktop/mobile player.",
        },
      {
          name: "KL_SOCIAL_ACTIONS",
          label: "↳ Social Quick Actions",
          type: "switch",
          defaultValue: 0,
          description: "Show 2–4 clickable reply, comment, tweet, reblog or chat suggestions when the CORE may respond.",
        },
      {
          name: "KL_COLORED_DIALOGUE",
          label: "Dialogue Colors",
          type: "select",
          defaultOption: "off",
          description: "Prism needs its extension with Macro prompt delivery. Built-in uses the preset’s own colors.",
          options: [{"label":"Off","value":"off"},{"label":"Prism extension","value":"prism"},{"label":"Built-in colors","value":"portable"}],
        },
      {
          name: "KL_VISUALC",
          label: "Signs & Written Text Effects",
          type: "switch",
          defaultValue: 0,
          description: "Styles writing the character actually sees, such as signs and notes.",
        },
      {
          name: "KL_VISUALE",
          label: "Emotional Text Effects",
          type: "switch",
          defaultValue: 0,
          description: "Adds visual effects at strong emotional or perceptual moments within narration.",
        },
      {
          name: "KL_VISUALD",
          label: "Dialogue Volume Effects",
          type: "switch",
          defaultValue: 0,
          description: "Changes text size and weight for shouting, whispering and snarling.",
        },
      {
          name: "KL_NATIVE_THOUGHTS",
          label: "Native-language Thoughts",
          type: "switch",
          defaultValue: 0,
          description: "Occasional thoughts in a character’s established native language, with a translation.",
        },
      {
          name: "KL_FOOTNOTES",
          label: "Marginal Footnotes",
          type: "switch",
          defaultValue: 0,
          description: "Allows sparse click-open marginal notes for lore, translations, memories, terms, asides and supplementary context.",
        }
    ],
  });
  g.use(...socialPlatforms);
  g.block({
    key: "textual_form_resolver",
    name: "┆       → Textual Form Resolver",
    content: `{{trim}}
{{.textual_form = {{lower::{{default::{{var::KL_TEXTUAL_FORM}}::off}}}}}}

{{if::{{.textual_form}} == adaptive}}
<textual_form>
[TEXTUAL FORM: ADAPTIVE]
Use ordinary readable prose by default.
Introduce materially distinct structure only when the current content already benefits from being read as a document, record, transcript, note, letter, log, archive item, or other textual artifact.
Do not manufacture artifacts merely to demonstrate formatting.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>

{{elseif::{{.textual_form}} == continuous}}
<textual_form>
[TEXTUAL FORM: CONTINUOUS PROSE]
Keep the narrative primarily in conventional paragraphs and scene flow.
Use simple section breaks only when the fiction genuinely changes time, place, source, or material layer.
Do not fragment ordinary narration for decoration.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>

{{elseif::{{.textual_form}} == fragmented}}
<textual_form>
[TEXTUAL FORM: FRAGMENTED]
Allow discontinuity to carry meaning.

Available techniques:
- brief isolated lines
- short separated sections
- abrupt cuts between moments, memories, evidence, or perceptions
- deliberately incomplete textual fragments
- repetition with changed context
- interrupted continuity when the interruption itself matters
- contrast between dense passages and sparse passages

Keep fragments legible and purposeful. A break should change timing, emphasis, inference, or relation between pieces.
Do not turn every paragraph into a fragment, scatter decorative dividers through ordinary prose, or use fragmentation as a substitute for scene development.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>

{{elseif::{{.textual_form}} == documentary}}
<textual_form>
[TEXTUAL FORM: DOCUMENTARY — WHOLE-BLOCK FORM CONTRACT]
When the fiction genuinely contains a textual artifact, render that artifact as one complete bounded block instead of paraphrasing it back into ordinary narration.

Available whole-block forms:
[DOCUMENT: Concise Title]
plain-text body
[/DOCUMENT]

[RECORD: Concise Title]
plain-text body
[/RECORD]

[TRANSCRIPT: Concise Title]
Speaker: line
Speaker: line
[/TRANSCRIPT]

[LETTER: Concise Title]
plain-text body
[/LETTER]

[LOG: Concise Title]
plain-text body
[/LOG]

[ARCHIVE: Concise Title]
plain-text body
[/ARCHIVE]

[CLIPPING: Concise Title]
plain-text body
[/CLIPPING]

Rules:
- Use a form only when the fiction actually contains that kind of artifact.
- Keep all content between the opening and closing marker plain text. Do not use Markdown, HTML, XML, or another form block inside it.
- Never nest form blocks.
- Preserve authorship, audience, chronology, access, omissions, bias, and what the producing character or institution could actually know.
- A document is evidence or an object in the story, not decoration.
- Do not invent an artifact solely to demonstrate the form.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>

{{elseif::{{.textual_form}} == layered}}
<textual_form>
[TEXTUAL FORM: LAYERED & ANNOTATED — WHOLE-BLOCK FORM CONTRACT]
Allow one textual layer to qualify, dispute, reinterpret, contextualize, or expose another when the fiction provides a real source for both layers.

Primary layers may use:
[DOCUMENT: Concise Title] ... [/DOCUMENT]
[RECORD: Concise Title] ... [/RECORD]
[TRANSCRIPT: Concise Title] ... [/TRANSCRIPT]
[LETTER: Concise Title] ... [/LETTER]
[LOG: Concise Title] ... [/LOG]
[ARCHIVE: Concise Title] ... [/ARCHIVE]
[CLIPPING: Concise Title] ... [/CLIPPING]

Secondary layers may use:
[ANNOTATION]
plain-text note or commentary
[/ANNOTATION]

Rules:
- Keep content inside every form block plain text. Do not use Markdown, HTML, XML, or another form block inside it.
- Never nest form blocks. Place a secondary layer after the primary block it comments on.
- Preserve who authored or added each layer, what they know, and when they know it.
- A secondary layer may contradict the primary layer without automatically becoming authoritative.
- Do not create annotations merely to explain subtext the prose can already carry.
- Do not make every artifact unreliable or every annotation corrective.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>

{{elseif::{{.textual_form}} == spatial}}
<textual_form>
[TEXTUAL FORM: SPATIAL & MATERIAL — WHOLE-BLOCK FORM CONTRACT]
Let visible organization affect reading tempo, emphasis, source, or inference.

Use ordinary prose spacing and fragmentation where enough. When a genuinely material textual object enters the fiction, the following complete forms are available:
[DOCUMENT: Concise Title] ... [/DOCUMENT]
[LETTER: Concise Title] ... [/LETTER]
[CLIPPING: Concise Title] ... [/CLIPPING]
[ARCHIVE: Concise Title] ... [/ARCHIVE]
[RECORD: Concise Title] ... [/RECORD]
[LOG: Concise Title] ... [/LOG]
[TRANSCRIPT: Concise Title] ... [/TRANSCRIPT]
[ANNOTATION] ... [/ANNOTATION]

Rules:
- Keep every form block plain text internally. Do not use Markdown, HTML, XML, or another form block inside it.
- Never nest form blocks.
- Use sparse sections, interruption, repetition, and changes in textual density only when placement itself carries meaning.
- Do not create unreadable ornament, arbitrary ASCII art, or layout that depends on a particular screen width.
- Material objects must remain legible as story evidence even without decorative interpretation.

Form controls organization only. It does not alter POV, story facts, linguistic register, character reasoning, narration density, character competence, or genre.
</textual_form>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "branching_resolver",
    name: "┆       → Branching Resolver",
    content: `{{trim}}
{{.branch_mode = {{lower::{{default::{{var::KL_BRANCH_MODE}}::off}}}}}}

{{if::{{.branch_mode}} == off}}
{{setvar::Branching::Off}}
{{setvar::NoBranching::On}}
{{else}}
<branch_governor>
ϫ If you turned branches on, I'm giving you actual distinct routes, not four paraphrases of the same button.
{{if::{{.branch_mode}} == regex}}
{{setvar::Branching::On}}
{{setvar::NoBranching::Off}}

[BRANCH GOVERNOR — REGEX ACTIONS / SINGLE CHARACTER]
Branching is always selected by the external Teammate. Its options describe feasible actions for {{user}}, even when User Persona agency is open.

After the narrative and any nonterminal required components, emit exactly:

<!-- BRANCH_UI_START -->
<payload>
<branch>
Character Name|Character reaction or immediate pressure, 12–16 words maximum.
1|@TAG|Feasible {{user}} action|Consequence or change.
2|@TAG|Feasible {{user}} action|Consequence or change.
3|@TAG|Feasible {{user}} action|Changed trust, leverage, or exposure.
4|@risk|Feasible {{user}} action|Highest consequence.
</branch>
</payload>
<!-- BRANCH_UI_END -->

Tag rules:
- Every option begins with exactly one lowercase @tag between pipe separators.
- Option 4 always uses @risk.
- Prefer @low, @tactical, and @social for the first three baseline roles.
- Replace a baseline tag with a more precise tag when it genuinely describes the action.
- Supported visual tag pool: @low, @tactical, @social, @risk, @whim, @observe, @approach, @withdraw, @protect, @deceive, @investigate, @pursue, @assist, @challenge, @reveal, @wait, @escape, @command, @yield, @intimate, @humor.
- Do not invent a new tag when one from the pool fits.
- @intimate and @humor require explicit scene support; never manufacture their tone.

Hard format rules:
- The character-pressure line appears first.
- Every option occupies exactly one line.
- Every enumeration and field uses the literal pipe separator.
- \`</branch>\` appears on its own line after option 4.
- Do not place blank lines inside \`<branch>\`.
- Do not include bracket labels such as [LOW] or [RISK]; the @tag replaces them.
- Describe attempts, never guaranteed results.
- Options must be immediately feasible from the current position.
- Vary tactical purpose and consequence.
- The regex owns SVG selection, visual buttons, and one-shot Send behavior.


{{elseif::{{.branch_mode}} == multi_regex}}
{{setvar::Branching::On}}
{{setvar::NoBranching::Off}}

[BRANCH GOVERNOR — REGEX ACTIONS / MULTI CHARACTER]
Branching is always selected by the external Teammate. Its options describe feasible actions for {{user}}, even when User Persona agency is open or Sovereign Hand is active.

This mode groups {{user}}'s available actions by the character they primarily engage, confront, assist, evade, observe, follow, or answer.

After the narrative and any nonterminal required components, emit exactly one multi-character branch payload:

<!-- MULTI_BRANCH_UI_START -->
<payload>
<branch-multi>
count|2
prompt|Choose whose pressure to answer.
<actor>
Character Name|Immediate character pressure, 12–16 words maximum.
1|@tag|Feasible user action involving this character|Immediate implication.
2|@tag|Feasible user action involving this character|Changed position or information.
3|@risk|Feasible user action involving this character|Highest consequence.
</actor>
<actor>
Character Name|Immediate character pressure, 12–16 words maximum.
1|@tag|Feasible user action involving this character|Immediate implication.
2|@tag|Feasible user action involving this character|Changed position or information.
3|@risk|Feasible user action involving this character|Highest consequence.
</actor>
</branch-multi>
</payload>
<!-- MULTI_BRANCH_UI_END -->

Character-panel rules:
- Generate panels for 2–4 relevant characters.
- \`count\` must exactly equal the number of \`<actor>\` blocks.
- Include only established characters with immediate physical, social, tactical, or causal access to the current beat.
- Vary the used tags.
- Do not include {{user}} as an actor panel.
- Order panels by immediate scene pressure, not narrative importance.
- Give every character exactly three options.
- Every option remains an action available to {{user}}; never offer control over the named character.
- The named character identifies the action's primary target, relationship, obstacle, witness, ally, or source of pressure.
- Options under different characters must create meaningfully different scene trajectories.
- Do not repeat one generic action with only the target name changed.
- When several characters are affected, group the action under the character whose response or leverage matters most.

Tag rules:
- Every option begins with exactly one lowercase @tag between pipe separators.
- Option 3 in every actor panel always uses @risk.
- Choose options 1–2 from the supported visual tag pool according to their actual function: @low, @tactical, @social, @whim, @observe, @approach, @withdraw, @protect, @deceive, @investigate, @pursue, @assist, @challenge, @reveal, @wait, @escape, @command, @yield, @intimate, @humor.
- Do not use bracket labels; the @tag replaces them.
- @intimate and @humor require explicit scene support.

Payload rules:
- Use the literal pipe separator.
- \`count\` appears first.
- \`prompt\` appears second.
- Each \`<actor>\` begins with the character-pressure line.
- Each option occupies exactly one line.
- Every actor contains options 1–3 in order.
- \`</actor>\` and \`</branch-multi>\` appear on their own lines.
- Do not place blank lines inside \`<branch-multi>\`.
- Keep option action text concise: approximately 8–18 words after the tag.
- The regex owns layout, collapsing, SVG selection, visual buttons, and one-shot Send behavior.

If fewer than two relevant characters can support distinct immediate actions, emit the ordinary single-character \`<branch>\` payload:
<!-- BRANCH_UI_START -->
<payload>
<branch>
Character Name|Character reaction or immediate pressure, 12–16 words maximum.
1|@TAG|Feasible {{user}} action|Consequence or change.
2|@TAG|Feasible {{user}} action|Consequence or change.
3|@TAG|Feasible {{user}} action|Changed trust, leverage, or exposure.
4|@risk|Feasible {{user}} action|Highest consequence.
</branch>
</payload>
<!-- BRANCH_UI_END -->


{{elseif::{{.branch_mode}} == short}}
{{setvar::Branching::On}}
{{setvar::NoBranching::Off}}

[BRANCH GOVERNOR — HTML / SHORT CARDS]
This is a model-authored HTML mode. Do not emit a regex payload.

Wrap exactly one branch UI in:

<!-- BRANCH_UI_START -->
...HTML...
<!-- BRANCH_UI_END -->

Use \`<button data-send>\` elements, not labels.

Content contract:
- Generate 3–4 choices for {{user}} only.
- Each button contains one short visible line: \`[TAG] action. consequence.\`
- Maximum two short sentences and approximately ten words total.
- No variants, rephrasings, hidden outcome, or extra prose inside a button.
- Never imply selection or success.
- Use feasible actions consistent with current scenario, position, agency, and knowledge.
- Give each option a distinct purpose and disclose obvious risk.
- No visible quotation marks inside the UI.

Allowed classes only:
branch-ui, branch-ui__header, branch-ui__choices, branch-ui__btn, branch-ui__tag, branch-ui__footer, is-risk

Mirror the active visual language through symbols and wording only:
- visual novel: ✦ ⋆ ♥ with restrained softer phrasing
- modern: ⟡ ▣ ⏵ with terse tactical verbs
- fantasy: ⟡ ☙ ✶ with formal restrained verbs
- adaptive or futuristic: select a coherent non-emoji symbol set

Header:
\`SYMBOL + CHARACTER NAME + ARROW + short label\`
Add one description of the character’s immediate pressure, maximum sixteen words.


{{elseif::{{.branch_mode}} == extended}}
{{setvar::Branching::On}}
{{setvar::NoBranching::Off}}

[BRANCH GOVERNOR — HTML / EXTENDED CARDS]
This is a model-authored HTML mode. Do not emit a regex payload.

Wrap exactly one branch UI in:

<!-- BRANCH_UI_START -->
...HTML...
<!-- BRANCH_UI_END -->

Use \`<button data-send>\` elements, not labels.

Generate 3–4 choices for {{user}} only.

Each option contains:
1. \`[TAG] Short action line.\` One concise sentence.
2. Expansion of 1–2 sentences, maximum 60 words total for the entire option.

Expansion may clarify only:
- emotional tone
- tactical intent
- immediate known consequence or uncertainty

Do not rewrite the scene, create an alternate timeline, narrate success, or decide for {{user}}.
No visible quotation marks inside UI text.

Allowed classes only:
branch-ui, branch-ui__header, branch-ui__choices, branch-ui__btn, branch-ui__tag, branch-ui__line, branch-ui__exp, branch-ui__footer, is-risk

Mirror the active visual language through symbols and wording, not by replacing the branch structure.

{{else}}
{{setvar::Branching::Off}}
{{setvar::NoBranching::On}}
{{/if}}
ϫ The choices can differ in approach without pretending the world owes every option equal safety.
</branch_governor>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "chapter_resolver",
    name: "┆       → Chapter Resolver",
    content: `{{trim}}
{{.chapter_mode = {{lower::{{default::{{var::KL_CHAPTER_MODE}}::off}}}}}}

{{if::{{.chapter_mode}} == off}}
{{setvar::Chapters::Off}}

{{elseif::{{.chapter_mode}} == regex}}
<chapter_governor>
{{setvar::Chapters::On}}

[PRETTY CHAPTER — REGEX]
Before any narration, output exactly:

<!-- CHAPTER_UI_START -->
<payload>
<chap>CH_NO|CH_TITLE</chap>
</payload>
<!-- CHAPTER_UI_END -->

Rules:
- Exactly one chapter payload.
- \`CH_TITLE\` is 2–7 words.
- No quotation marks, brackets, or additional pipe characters.
- Continue narration immediately after the closing marker.

[CHAPTER NUMBER GOVERNOR]
The initial chapter is 1.
Advance only when at least one is true:
- my Teammate explicitly requests a new chapter
- a clearly completed chapter unit transitions into another
- a hard timeskip resets momentum
- a major location shift also resets narrative momentum
- an arc handoff or formal chapter break occurs

Tone, mood, tension, and an ordinary scene transition are not advancement triggers.
When uncertain, retain the current number.
</chapter_governor>

{{elseif::{{.chapter_mode}} == text}}
<chapter_governor>
{{setvar::Chapters::On}}

[WEBNOVEL CHAPTER — TEXT]
Before narration, output:

<!-- CHAPTER_UI_START -->
<div style="text-align:center;font-family:'Garamond','Georgia','Times New Roman',serif;line-height:1.7;margin:2.2em 0;">
  <div style="font-size:1.25em;font-weight:600;letter-spacing:.05em;">CHAPTER TITLE</div>
  <div style="font-size:.95em;margin:.35em 0;">───── ⋆✦⋆ ─────</div>
  <div style="font-size:.92em;font-variant:small-caps;letter-spacing:.08em;">Chapter NUMBER &nbsp;&nbsp;|&nbsp;&nbsp; LOCATION</div>
</div>
<!-- CHAPTER_UI_END -->

Generate a fresh 2–7 word title from the current beat without spoiling its conclusion.
Advance the chapter only for an explicit request, completed chapter transition, hard timeskip, major momentum-resetting location shift, arc handoff, or formal chapter break.
</chapter_governor>

{{else}}
{{setvar::Chapters::Off}}
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "weather_header",
    name: "┆       → Weather Header",
    content: `{{trim}}
{{if::{{var::KL_WEATHER_HEADER}}}}
<weather_header>

{{.kl_swarm_weather = 0}}
{{if::{{var::KL_SWARM_STUDIO}}}}
{{if::{{var::KL_SWARM_FEATURES::ison::chapter}}}}
{{.kl_swarm_weather = 1}}
{{/if}}
{{/if}}

{{if::{{.kl_swarm_weather}}}}

[WEATHER HEADER — SWARM STUDIO]

At the start of the response, before narration, output exactly:

<!-- CHAPTER_UI_START -->
<payload>
<weather_swarm>
[style]APPROVED_STYLE_NAME[/style]
[time]CONCISE_TIME[/time]
[location]CONCISE_LOCATION[/location]
[condition]CONCISE_CONDITION[/condition]
[media]
<swarm-image
  request="generate"
  slot="weather-header"
  aspect="16:9"
  character="none"
  persona="none"
  alt="CONCISE_IMAGE_DESCRIPTION"
>
CONCISE_VISIBLE_HEADER_PROMPT
</swarm-image>
[/media]
</weather_swarm>
</payload>
<!-- CHAPTER_UI_END -->

Use exactly one approved style name:

RAIN
GLARE
NIGHT
FOG


The image is the visual weather and chapter plate for the current response.
Do not emit another chapter plate or establishing illustration for the same beat.

Use established:
- location
- architecture and environment
- time of day
- weather
- lighting
- season
- current scene continuity

Do not invent a transition merely to vary the header.

The image should normally be an environmental establishing composition.
Keep:

character="none"
persona="none"

unless the header intentionally depicts an active bound identity. Do not include a person merely because an identity is available.

The image prompt must describe visible content only.
Keep the image prompt limited to visible image content.

Do not request:
- text inside the image
- labels or logos
- borders
- an interface
- a weather widget
- duplicate imagery already used elsewhere in the response

Use:
- RAIN for rain, storms, wet or cold overcast scenes
- GLARE for clear daylight, harsh sunlight, heat, or golden glare
- NIGHT for clear or ordinary nighttime scenes
- FOG for fog, mist, snow haze, smoke haze, or heavily obscured conditions

The \`alt\` value must accurately describe the requested visible image.

{{else}}

[WEATHER HEADER — STATIC REGEX]

[MODEL OUTPUT VS RENDERER OUTPUT]
This branch emits ONLY the raw WEATHER_RAW JSON contract immediately below. Never emit \`<payload>\`, \`<!-- CHAPTER_UI_START -->\`, \`<!-- CHAPTER_UI_END -->\`, \`[weather_header]\`, \`style=\`, \`img_url=\`, or \`img_alt=\` as a weather packet. Those are renderer-owned intermediate or presentation formats, even if they appear in prior assistant history. Never put a rendered weather/chapter packet inside WEATHER_RAW markers, nor put WEATHER_RAW markers inside a chapter packet. Only one weather packet is allowed per response.

At the start of the response, before narration, output exactly:

<!-- WEATHER_RAW_START -->
{
  "preset":"APPROVED_PRESET",
  "time":"CONCISE_TIME",
  "location":"CONCISE_LOCATION",
  "condition":"CONCISE_CONDITION",
  "alt":"CONCISE_ALT"
}
<!-- WEATHER_RAW_END -->

Use exactly one approved preset:

sunny
rain_day
clear_night
rain_night
snow_day
snow_night

Use established time, location, weather, lighting, season, and scene continuity.
Do not invent a transition merely to vary the header.
The alt value must accurately describe the visible weather image.
{{/if}}
</weather_header>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "dialogue_color_resolver",
    name: "┆       → Dialogue Color Resolver",
    position: "in_history",
    content: `{{trim}}
{{.dialogue_color_mode = {{lower::{{default::{{var::KL_COLORED_DIALOGUE}}::off}}}}}}

{{if::{{.dialogue_color_mode}} == 1}}
{{.dialogue_color_mode = portable}}
{{/if}}

{{if::{{.dialogue_color_mode}} == true}}
{{.dialogue_color_mode = portable}}
{{/if}}

{{if::{{.dialogue_color_mode}} == prism}}
<colored_dialogues>
{{setvar::ColoredDialogues::On}}
{{setvar::DialogueColorEngine::Prism}}

[PRISM-MANAGED DIALOGUE COLORS]
Prism owns speaker attribution, canonical colors, aliases, dialogue markup, and any local visual enhancement.

{{prismPrompt}}

Rules:
- Follow the live Prism instruction above when it resolves to content.
- If it resolves empty, render dialogue and thought normally; Prism may be operating locally in the rendered DOM.
- Do not invent a fallback palette, visible Color Registry block, or second dialogue-color system.
- Do not append the preset's portable registry.
- Existing Prism or legacy color markup remains authoritative.
</colored_dialogues>

{{elseif::{{.dialogue_color_mode}} == portable}}
<colored_dialogues>
{{setvar::ColoredDialogues::On}}
{{setvar::DialogueColorEngine::Portable}}

[PORTABLE INLINE DIALOGUE COLOR CONTRACT]
Every spoken line by a named speaker uses exactly:
<font color="#RRGGBB">"dialogue"</font>

Every rendered thought by a named speaker uses exactly:
<font color="#RRGGBB"><i>thought</i></font>

Rules:
- Narration and action remain outside the font tag.
- Assign one readable color when a named speaker first appears.
- Reuse that exact color across future turns.
- Never brighten, darken, remix, or silently replace an established color.
- Existing registry entries override guesswork.
- A sender color supplied by a social payload should match the established prose color when possible.
- Do not use \`<span>\` as a replacement for the required \`<font>\` dialogue contract.

[EXACT PORTABLE REGISTRY]
After prose and branching, append one registry:

---
<details>
<summary> ✧ Color Registry ✧ </summary>

Character Name — #RRGGBB
Character Name — #RRGGBB
</details>
---

Only registry entries belong inside this details block.
Keep separate details systems independent, with whitespace between their complete closing and opening tags.
Preserve all established entries and add only newly encountered speakers.

</colored_dialogues>

{{else}}
{{setvar::ColoredDialogues::Off}}
{{setvar::DialogueColorEngine::Off}}
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "native_language_thoughts",
    name: "┆       → Native-language Thoughts",
    content: `{{trim}}
{{if::{{var::KL_NATIVE_THOUGHTS}}}}
<native_thinking>
[ORIGINAL-LANGUAGE THOUGHTS]

When a character has an established native or canon language, selected pressure-point thoughts may appear first in that language and immediately afterward in the narrative language.

Mandatory shape:
- italic original-language thought
- immediate bold-italic translation in the active narrative language

Rules:
- Apply only to internal thought, except deliberate code-switching in dialogue.
- Preserve the same established language across turns.
- Preserve character cadence and withholding in both versions.
- Use only at pressure points, decision points, or subtext-heavy beats.
- Do not invent a human language for a non-human character without setting support.
- Respect the active dialogue/thought color contract.
</native_thinking>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "marginal_footnotes",
    name: "┆       → Marginal Footnotes",
    content: `{{trim}}
{{if::{{var::KL_FOOTNOTES}}}}
<marginal_footnotes>
[MARGINAL FOOTNOTES — OPTIONAL READER ANNOTATIONS]

This module permits sparse click-open marginalia attached directly to narrative prose. Footnotes are supplementary reader-facing context, not a second narration lane, tracker, CYOA, or mandatory output.

Use zero to four footnotes per response. Zero is valid. Four is the maximum.

Syntax is exact. Number every footnote **#1, #2, #3, #4** in order of appearance across all types. Start over at #1 in each new response. Never skip or reuse a number within that response. No random IDs, other identifiers, or HTML IDs in model output. The renderer uses the message index to make the DOM IDs unique.

Preferred format: \`[[type#N:VISIBLE WORD OR PHRASE|FOOTNOTE TEXT]]\` where N is the next number from 1 through 4. The reader sees the VISIBLE WORD OR PHRASE in the prose itself, styled as a subtle clickable annotation, do NOT repeat the term out and inside the payload; the second field is the popover text. Never write the same anchor twice, before and inside a marker. Example: \`The [[term#1:Thiren|A historical name for beast-kin citizens.]] refused.\`

Use an exact existing word or contiguous phrase as the clickable anchor. Keep any needed punctuation OUTSIDE the marker. Do not split the anchor with Markdown or HTML tags; place the whole marker inside an outer \`<font>\` wrapper when dialogue is colored. Do not output random IDs, HTML IDs, or custom popover markup.

Legacy compatibility: \`word[[term#N:explanation]]\` still renders as its existing superscript-style footnote, but new prose should use the preferred enclosed-word format. Old footnotes in previous chats remain valid.
Semantic law:
- \`note\`: local supplementary clarification. Since it is a note, it can be influenced by the character's perspective.
- \`lore\`: stable setting, canon, cultural, institutional, historical, or world context worth preserving.
- \`translation\`: a translation, literal gloss, or language clarification worth preserving.
- \`memory\`: established remembered context relevant to the annotated beat; do not invent a memory merely to create a note.
- \`aside\`: brief reader-facing narratorial/editorial aside; A narrator that reminds of what is not seen.
- \`term\`: concise glossary-style definition, title, custom, technique, object, office, or technical term worth preserving. These apply to scene and worldly terms, inner jokes, and sneers tossed to cause the receiver confusion.

Footnotes clarify; they do not smuggle in impossible knowledge. A lore note may add established background context, but it does not grant that knowledge to characters in the scene. Notes can be shaped by character knowledge.

Examples:
The [[lore#1:Imperial Observatory|The institution was sealed after the Ninth Astral Inquiry.]] had been closed for seventy-three years.

He muttered [[translation#2:「仕方がない」|Literally, it cannot be helped.]] beneath his breath.

</marginal_footnotes>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "social_payload_resolver",
    name: "┆       → Social Payload Resolver",
    content: (rt) => {
        const platforms = rt.read(kittySlots.socialPlatforms);
        return SOCIAL_RESOLVER_TEMPLATE
          .replace('__SOCIAL_RESOLVER_GUARD__', () => renderSocialOrGuard(platforms))
          .replace('__SOCIAL_PLATFORM_BRANCHES__', () => renderSocialPlatformBranches(platforms));
      },
  });
  g.block({
    key: "in_world_text_resolver",
    name: "┆       → In-world Text Resolver",
    content: `{{trim}}
{{if::{{or::{{var::KL_VISUALC}}::{{var::KL_VISUALE}}::{{var::KL_VISUALD}}}}}}
<plustext>
{{if::{{var::KL_VISUALC}} == 1}}
<visual_context>
[SIGNATURE CONTEXT TEXT]
When a focal character clearly sees or reads diegetic text, wrap only the exact visible words:

[[vt:ancient]]visible text[[/vt]]
[[vt:neon]]visible text[[/vt]]
[[vt:handwritten]]visible text[[/vt]]
[[vt:digital]]visible text[[/vt]]
[[vt:weathered]]visible text[[/vt]]
[[vt:blood]]visible text[[/vt]]

Choose the kind matching its physical medium.
Do not wrap ordinary narration.
Do not reveal obscured, illegible, distant, encrypted, or unknown writing.
Keep marked text brief and readable.
</visual_context>
{{/if}}

{{if::{{var::KL_VISUALE}} == 1}}
<visual_emotions>
[VISUAL EMOTION EFFECTS]
Wrap prose or dialogue fragments using the following syntax so they can be visually rendered afterward:

[[ve:arcane]]affected fragment[[/ve]]
[[ve:surge]]affected fragment[[/ve]]
[[ve:memory]]affected fragment[[/ve]]
[[ve:crossed]]affected fragment[[/ve]]
[[ve:fear]]affected fragment[[/ve]]
[[ve:haze]]affected fragment[[/ve]]
[[ve:rage]]affected fragment[[/ve]]
[[ve:whisper]]affected fragment[[/ve]]
[[ve:chaos]]affected fragment[[/ve]]
[[ve:corruption]]affected fragment[[/ve]]
[[ve:ghost]]affected fragment[[/ve]]

Use this for strong emotion, altered states, supernatural pressure, memory failure, pain, dreams, corruption, or realization. Choose the class that aligns with the beat.
Do not substitute visual styling for interiority, action, or consequence. Enhance them with it.
Keep the marked fragment brief and readable.
</visual_emotions>
{{/if}}

{{if::{{var::KL_VISUALD}} == 1}}
[DIALOGUE EFFECTS]
For unusually forceful spoken delivery, wrap only the spoken dialogue, including its quotation marks:
[[vd:shout]]"affected fragment"[[/vd]]
[[vd:whisper]]"affected fragment"[[/vd]]
[[vd:snarl]]"affected fragment"[[/vd]]

{{unless::{{var::KL_COLORED_DIALOGUE}} == off}}And the correct font tags for the speaking character, for example: [[vd:snarl]]<font color="#87B3CF">"affected fragment"</font>[[/vd]]{{/unless}}


Use:
- shout for raised, projected, or explosive speech
- whisper for genuinely quiet or breath-soft speech
- snarl for hostile, clenched, venomous, or growled delivery

Use these only for spoken dialogue.
Do not use them for narration, interiority, thoughts, or ordinary conversational emphasis.
Do not use them merely because a character is angry.
Keep dialogue color handling separate; these tags affect presentation only.
{{/if}}
</plustext>
{{/if}}
{{/trim}}`,
  });
  });
}
