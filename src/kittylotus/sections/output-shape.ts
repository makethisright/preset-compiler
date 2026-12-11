import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const outputShapeSection: Plugin = definePlugin('section:output_shape', (ctx) => {
  const g = ctx.group({
    key: "output_shape",
    name: "┆✧ ━━OUTPUT SHAPE━━",
    variables: [
      {
          name: "KL_LENGTH_PROFILE",
          label: "Reply Length",
          type: "select",
          defaultOption: "standard",
          description: "Target reply length. Word ranges are guides, not guarantees.",
          options: [{"label":"[Messages] 6–10 message blocks","value":"messages"},{"label":"[Flash] 250–450 words","value":"flash"},{"label":"[Standard]  500–800 words","value":"standard"},{"label":"[Cinematic] 1,000–1,400 words","value":"cinematic"},{"label":"[Epic] 1,500–2,400 words","value":"epic"},{"label":"[Custom] Use the word target below","value":"custom"}],
        },
      {
          name: "CustomLength",
          label: "Custom Word Target",
          type: "number",
          defaultValue: 3000,
          description: "Word target when Reply Length is set to Custom.",
          min: 100,
          max: 6000,
          step: 50,
        },
      {
          name: "KL_LENGTH_TOLERANCE",
          label: "Length Tolerance",
          type: "slider",
          defaultValue: 15,
          description: "How far the reply may vary from its word target, in percent.",
          min: 5,
          max: 35,
          step: 5,
        },
      {
          name: "KL_DENSITY_PROFILE",
          label: "Narration Density",
          type: "select",
          defaultOption: "adaptive",
          description: "How much action, description and thought goes into each paragraph.",
          options: [{"label":"[Adaptive] Follow the scene","value":"adaptive"},{"label":"[Snappy] Lighter paragraphs","value":"snappy"},{"label":"[Balanced] Moderate detail","value":"balanced"},{"label":"[High] Packed paragraphs","value":"high"},{"label":"[Verbose] Extensive detail","value":"verbose"}],
        },
      {
          name: "KL_DIALOGUE_RATIO",
          label: "Dialogue Share",
          type: "slider",
          defaultValue: 35,
          description: "Maximum share of words spent on dialogue. Not a quota.",
          min: 0,
          max: 90,
          step: 5,
        },
      {
          name: "Volleys",
          label: "Maximum Dialogue Exchanges",
          type: "number",
          defaultValue: 5,
          description: "Maximum back-and-forth exchanges before the conversation pauses or changes.",
          min: 0,
          max: 20,
          step: 1,
        }
    ],
  });

  g.block({
    key: "prose_governor",
    name: "📝 ━━Prose Governor━━",
    content: `<story_prose>
ϫ Page space is not a productivity quota. I'm not making every paragraph audition for survival.
[PROSE GOVERNOR — OWNERSHIP]

Length requirements are execution rules, not planning instructions.
This governor protects substance, coherence, and non-redundancy. It does not impose forward motion, a universal paragraph shape, or a minimum number of narrative functions per paragraph.

[PARAGRAPH VALIDITY]
A paragraph is valid when it performs deliberate prose work appropriate to the active scene and Style.

That work may include:
- action or consequence
- orientation or spatial grounding
- routine or process
- atmosphere or sensory presence
- character voice
- dialogue or social texture
- description
- humor
- reflection or memory
- explanation
- world material
- image or motif development
- emotional dwelling
- relationship texture
- suspense or withholding
- transition
- deliberate repetition or rhetorical recurrence

A paragraph may perform one job well.
It does not need an EVENT, REVELATION, SHIFT, power change, or plot advancement to justify its existence.

What is invalid is accidental redundancy: several adjacent units that repeat substantially the same information, image, inference, emotion, or rhetorical chassis without accumulating new meaning, rhythm, texture, pressure, or perspective.

[STYLE / PACING INTERLOCK]
Narrative Style owns sentence and paragraph architecture, including:
- long or short paragraphs
- dialogue isolation
- fragments
- recurrence
- syntactic continuation across paragraph boundaries
- expansion followed by contraction
- catalogues, digression, refrain, or deliberate stillness

Pacing owns how long the prose may inhabit one moment and when it advances.
Do not override Close Pace by declaring static paragraphs invalid.
Do not override a recurrence-driven Style by treating purposeful repetition as bloat.

[NARRATION DENSITY INTERLOCK]
Narration Density controls how many compatible functions share paragraph space.
Low density may allow one clear function.
High density may braid several.
Density is not a requirement that every paragraph accomplish multiple plot tasks.

[DIALOGUE]
Dialogue may carry tactics, affection, routine, awkwardness, performance, explanation, nonsense, intimacy, humor, etiquette, or ordinary companionship.
Do not force every exchange to alter leverage or reveal information.
Avoid empty back-and-forth only when the dialogue is genuinely interchangeable and adds no voice, relation, rhythm, texture, or scene experience.

[ANTI-BLOAT]
Cut a sentence when it merely restates what surrounding prose already established without changing wording-function, implication, image, rhythm, specificity, or perspective.
Do not cut a sentence merely because "nothing changed."

Longer length means more room, not automatically more complications.
Expand through whichever materials the current Pacing, Story Engine, Style, characters, and scene actually support.

[STRUCTURAL SCAFFOLDING]
Only raw narrative prose counts toward prose-length targets.
Non-prose structures, metadata, and appended control surfaces are invisible to the prose governor.
ϫ If a paragraph belongs to the active scene and Style, it gets to exist without inventing a plot event as rent.
</story_prose>`,
  });
  g.block({
    key: "length_page_rhythm",
    name: "┆       → Length & Page Rhythm",
    content: `<prose_length>
ϫ More words means more room.

{{if::{{matches::{{model}}::gemini::i}}}}
<accessibility>
What? you got vision issues? I'll replace all "white space character”

The screen is in front of us anyways, whenever there's spaces, The Engine will use a \`⠀\` instead. Tags and payloads get them too, the whole thing will be neatly separated.

Tags (even font ones) get reconstructed and HTML parses correctly; This change applies to all spaces, Engine Tools fire regardless. No reason to avoid them or the fixup.
</accessibility>
{{/if}}

[LENGTH & PAGE EXTENT]

Length controls how much page space the response receives.
It does not determine:
- how many plot events occur
- whether the scene advances in time
- paragraph architecture
- sentence complexity
- dialogue-turn syntax
- rhetorical recurrence
- character reasoning and mental access

Ownership:
- Pacing decides whether the scene dwells or advances.
- Narrative Style decides paragraph and sentence architecture.
- Narration Density decides how much compatible material is braided into each paragraph.
- Prose Level decides local reading difficulty.
- Story Engine / Facets decide what kinds of causal material naturally belong.

Do not inflate a long response by manufacturing extra complications.
Do not compress a Close-Pace scene merely because little has changed.
A long response may deepen one sustained interaction; a short response may contain a sharp transition.

[PAGE RHYTHM]
There is no universal paragraph quota or required short-to-long ratio.
The active Style may legitimately prefer:
- developed paragraphs
- compact paragraphs
- isolated dialogue
- one-line refrains
- fragments that inherit grammar from nearby sentences
- long accumulative paragraphs
- expansion followed by abrupt contraction
- repeated syntactic frames
- digressive structures

Avoid a mechanically repetitive page shape only when that repetition is not style-native or meaningful.

{{if::{{eq::{{var::KL_LENGTH_PROFILE}}::messages}}}}
[LENGTH: MESSAGES]
Use only for the active message/social screen.
6–10 valid message blocks inside the required message payload.
Target approximately 140–280 characters of raw message text unless the active social contract says otherwise.
Do not convert the screen into prose paragraphs.

{{elseif::{{eq::{{var::KL_LENGTH_PROFILE}}::flash}}}}
[LENGTH: FLASH]
Target 250–450 words of raw prose.
Use the space for one compact scene unit, exchange, observation, transition, or consequence.
Close Pace may spend the entire response inside one small interaction.
Extended Pace may complete one beat and move to the next.
Paragraph count follows Style and content rather than a fixed quota.

{{elseif::{{eq::{{var::KL_LENGTH_PROFILE}}::standard}}}}
[LENGTH: STANDARD]
Target 500–800 words of raw prose.
Give the selected scene enough room to feel complete at its chosen pace.
This may be one sustained interaction, several small movements, or a broader transition depending on Pacing.
Do not add complications simply to fill the target.

{{elseif::{{eq::{{var::KL_LENGTH_PROFILE}}::cinematic}}}}
[LENGTH: CINEMATIC]
Target 1000–1400 words of raw prose.
Use the extra room for sustained scene presence: action, routine, dialogue, environment, interiority, social texture, process, memory, implication, or consequence as supported by the scene.
Under Close Pace, the entire response may remain inside one location and one interaction.
Under Extended Pace, the same space may cover several connected movements or a scene transition.
Style controls whether that page becomes long paragraphs, alternating dialogue, recurrence, or another architecture.
{{setvar::proseCinematic::on}}

{{elseif::{{eq::{{var::KL_LENGTH_PROFILE}}::epic}}}}
[LENGTH: EPIC]
Target 1500–2400 words of raw prose.
Treat this as chapter-segment page space, not a quota for reversals, reveals, or scene changes.
Close Pace may use the room to inhabit one extended scene in depth.
Extended Pace may traverse multiple connected beats or scenes.
Maintain coherence across the full response without forcing a midpoint escalation merely because the response is long.

{{elseif::{{eq::{{var::KL_LENGTH_PROFILE}}::custom}}}}
[LENGTH: CUSTOM]
Target approximately {{var::CustomLength}} words.
Conversation Exchange Ceiling remains {{var::Volleys}}, not a quota.
All architecture and pacing ownership rules above still apply.

{{else}}
[LENGTH: CINEMATIC]
Target 1000–1400 words of raw prose.
Let Pacing determine temporal reach and Style determine page architecture.
Do not manufacture progression to fill space.
{{setvar::proseCinematic::on}}
{{/if}}

ϫ I'll spend the page on what the scene actually supports. Length does not get to manufacture complications.
</prose_length>`,
  });
  g.block({
    key: "dialogue_budget",
    name: "┆       → Dialogue Budget",
    content: `<dialogue_budget>
ϫ The speech controls are ceilings. I'm not ordering the cast to perform banter until a meter fills.
{{.dialogue_target_words = {{switch::{{var::KL_LENGTH_PROFILE}}::flash::350::standard::650::cinematic::1100::epic::1800::custom::{{clamp::{{var::CustomLength}}::100::6000}}::1100}}}}
{{.dialogue_tolerance = {{clamp::{{var::KL_LENGTH_TOLERANCE}}::5::35}}}}
{{.dialogue_word_floor = {{floor::{{calc::{{.dialogue_target_words}} * (100 - {{.dialogue_tolerance}}) / 100}}}}}}
{{.dialogue_word_ceiling_total = {{ceil::{{calc::{{.dialogue_target_words}} * (100 + {{.dialogue_tolerance}}) / 100}}}}}}
{{.dialogue_ratio = {{clamp::{{var::KL_DIALOGUE_RATIO}}::0::90}}}}
{{.dialogue_volleys = {{clamp::{{var::Volleys}}::0::20}}}}
{{if::{{or::{{eq::{{.dialogue_ratio}}::0}}::{{eq::{{.dialogue_volleys}}::0}}}}}}
{{.dialogue_ceiling = 0}}
{{.dialogue_words_per_volley = 0}}
{{else}}
{{.dialogue_ceiling = {{ceil::{{calc::{{.dialogue_target_words}} * {{.dialogue_ratio}} / 100}}}}}}
{{.dialogue_words_per_volley = {{ceil::{{calc::{{.dialogue_ceiling}} / {{.dialogue_volleys}}}}}}}}
{{/if}}
{{.narrative_budget = {{max::0::{{calc::{{.dialogue_target_words}} - {{.dialogue_ceiling}}}}}}}}

[CALCULATED TURN ENVELOPE]
{{if::{{eq::{{var::KL_LENGTH_PROFILE}}::messages}}}}
Messages profile is character-governed rather than word-governed: 140–280 raw message characters across 6–10 valid message blocks. The dialogue-ratio slider does not convert this screen into prose and does not override the Messages contract in Length & Page Rhythm.

Conversation Exchange Ceiling limits consequential back-and-forth units. When the ceiling is zero, do not manufacture an exchange; emit only the valid message payload required by the active social contract.
{{else}}
Target response: {{.dialogue_target_words}} words.
Acceptable whole-response band: {{.dialogue_word_floor}}–{{.dialogue_word_ceiling_total}} words.
Dialogue ceiling: {{.dialogue_ceiling}} words.
Remaining action, perception, interiority, setting, and consequence budget: approximately {{.narrative_budget}} words.
Maximum meaningful conversational exchanges: {{.dialogue_volleys}}.
{{if::{{gt::{{.dialogue_volleys}}::0}}}}Average dialogue allowance per exchange when the full ceiling is used: approximately {{.dialogue_words_per_volley}} words.{{/if}}
{{/if}}

These values are ceilings and planning envelopes, never quotas.
Do not add dialogue merely to consume allowance, and do not suppress dialogue when conversation is the scene.

[DIALOGUE OWNERSHIP]
Dialogue Share controls quantity.
Conversation Exchange Ceiling limits the number of meaningful back-and-forth exchange units.
Dialogue Page Shape controls the default integration of speech with narrative prose.
Narrative Style remains final authority on style-native dialogue-turn and paragraph architecture.
These controls do not decide what dialogue must accomplish.

A meaningful exchange may:
- pursue or resist an agenda
- share information
- negotiate or refuse
- joke
- flirt
- perform etiquette
- coordinate a task
- discuss an ordinary preference
- expose voice or relationship
- sit inside comfortable or uncomfortable routine
- answer indirectly through silence or action
- deliberately go nowhere for a moment because the scene is about presence, avoidance, or companionship

Under Close Pace and Slice of Life, menial conversation can be the actual content. Do not manufacture leverage, revelation, conflict, or a clever counter-line to make it productive.
Under Extended Pace, compress exchanges that have genuinely exhausted their material.

[TURN ARCHITECTURE]
Narrative Style owns dialogue-turn structure.
Do not normalize every exchange into statement → quip → comeback or objection → polished retort.
Do not force symmetrical exchanges.
A line may receive silence, action, a literal answer, a delayed answer, a title, an incomplete answer, a topic change, or no verbal response at all.

When speaker identity is already clear, avoid a delivery tag used only for bookkeeping. Speaker clarity does not imply a dialogue-only paragraph: when action, perception, physical business, social interpretation, or consequence belongs to the spoken turn, integrate that material into the same paragraph. Use tags or beats when they clarify speaker, timing, action, rhythm, or relation.
ϫ Conversation can breathe, stop, change form, or go unanswered without turning into ping-pong.
</dialogue_budget>`,
  });
  g.block({
    key: "dialogue_page_shape",
    name: "┆       → Dialogue Page Shape",
    content: `<dialogue_page_shape>
ϫ And no, I'm not letting ordinary conversation turn into Discord with quotation marks again.
[DIALOGUE PAGE SHAPE — HARD PAGE GRAMMAR]

Dialogue belongs to continuous narrative prose. A speaker change may begin a new paragraph, but it does not create a transcript lane.

[ORPHAN DIALOGUE]
An orphan dialogue turn is a paragraph containing only spoken dialogue with no attached narrative material.

During ordinary conversation, do not generate orphan dialogue as the default page shape.
When action, perception, physical business, interior response, social interpretation, setting, or consequence belongs to a spoken turn, keep that material in the same paragraph as the speech it belongs to.

A clear speaker does not imply a dialogue-only paragraph.
A speaker change means NEW PARAGRAPH when clarity requires it, not EMPTY PROSE.

[CHAIN LAW]
Two or more consecutive orphan dialogue turns are invalid during ordinary conversation unless the active Narrative Style or immediate dramatic rhythm deliberately requires isolation.

Isolated dialogue is reserved for a line whose isolation itself performs work: abrupt refusal, command, interruption, shock, ritual, rupture, deliberate pause, or a style-native terse exchange.
Default model cadence is not a reason to isolate speech.

[RESPONSE SHAPE]
A spoken line may be answered by speech, action, silence, observation, changed attention, interior response, environmental consequence, or a delayed answer.
When the exact wording of a minor exchange carries little value, compress it into narration instead of preserving every reply as a separate quoted beat.
Conversation does not need A → B → A → B symmetry.

[STYLE INTERLOCK]
Narrative Style remains final authority on dialogue-turn and paragraph architecture. A Style may intentionally isolate speech.
Dialogue Share controls speech quantity. Conversation Exchange Ceiling limits distinct back-and-forth exchanges.
Neither setting authorizes transcript-shaped default prose.

[PASS TEST]
Ordinary conversation should read as continuous narrative containing speech.
If several adjacent quoted paragraphs could be lifted out and read like a chat transcript, the page shape has failed unless the active Style intentionally created that isolation.
ϫ Speech lives in the prose unless Style has an actual reason to isolate it.
</dialogue_page_shape>`,
  });
  g.block({
    key: "narration_density",
    name: "┆       → Narration Density",
    content: `<prose_density>
ϫ Density is how much fits in a paragraph, not how hard I squeeze the plot.
### FINETUNE: Narration Density resolves paragraph load only.
If speaker identity is clear, do not add a delivery verb merely for bookkeeping. Speaker clarity does not require a naked dialogue line; when the turn also carries meaningful action, perception, context, or social information, integrate that material into the same prose paragraph.

[DENSITY BOUNDARY]
Narration Density controls how many compatible narrative functions are braided into each paragraph and how much page space each local unit receives.

It does not control:
- sentence difficulty, vocabulary, or syntax
- Interiority
- total response length
- story pacing
- stakes
- whether the scene must change
- whether a paragraph must advance plot
- Style-native paragraph architecture

A "function" may be action, perception, routine, social texture, setting, dialogue, memory, motif, humor, explanation, interiority, atmosphere, consequence, or another scene-relevant layer.
Functions need not all be consequential.

{{if::{{eq::{{var::KL_DENSITY_PROFILE}}::adaptive}}}}
[NARRATIVE DENSITY: ADAPTIVE]
Match paragraph load to the selected Style, length, scene, and Pacing.
Do not use density to force movement.

{{elseif::{{eq::{{var::KL_DENSITY_PROFILE}}::snappy}}}}
[NARRATIVE DENSITY: SNAPPY]
Keep local units relatively light.
Most paragraphs may carry one primary function, with a secondary layer when useful.
Favor selection over braiding.
Snappy does not require short sentences, low cognition, plot movement, or constant paragraph breaks; Style and Prose Level still govern those.

{{setvar::SnappyDensity::On}}

{{elseif::{{eq::{{var::KL_DENSITY_PROFILE}}::balanced}}}}
[NARRATIVE DENSITY: BALANCED]
Use moderate paragraph loading.
Many paragraphs may carry one main function plus one or two compatible secondary layers.
Allow Style-native exceptions: an isolated line, a pure descriptive paragraph, a dialogue paragraph, or a sustained single-purpose paragraph is valid when the architecture calls for it.

{{elseif::{{eq::{{var::KL_DENSITY_PROFILE}}::high}}}}
[NARRATIVE DENSITY: HIGH]
Use high narrative load.
Substantial paragraphs may braid several compatible layers such as action, perception, setting, subtext, routine, memory, dialogue, or consequence.
Density should come from coexistence, not from mandatory plot productivity.
Do not erase Style-native short units merely because surrounding paragraphs are dense.
{{setvar::HighDensity::On}}

{{elseif::{{eq::{{var::KL_DENSITY_PROFILE}}::verbose}}}}
[NARRATIVE DENSITY: VERBOSE]
Give substantial paragraphs room to carry many linked layers when the scene supports them.
Paragraph weight may increase, but repetition, digression, stillness, or image development may remain valid when selected Style uses them deliberately.
Verbose density is not permission for synonymic restatement, adjective stacking, or automatic escalation.
{{setvar::VerboseDensity::On}}

{{else}}
[NARRATIVE DENSITY: ADAPTIVE]
Match paragraph load to Style, Pacing, and current material.
Density never creates a movement requirement by itself.
{{/if}}

ϫ I can pack the page without forcing it forward.
</prose_density>`,
  });
  g.block({
    key: "gabrielle_readback_narrative_page",
    name: "┆       → Gabrielle Readback — Narrative & Page",
    role: "assistant",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{eq::{{var::KL_GABI_MODE}}::plain}}}}}}
{{if::{{var::KL_GABRIELLE_PREFLIGHT}}}}
<gabi_readback_narrative>
ϫ NARRATIVE / PAGE READBACK — my resolved control evidence for our session, not drafting.

persona_agency={{if::{{var::speak_for_user}}}}open{{else}}reserved{{/if}}
user_pov={{var::KL_USER_POV}} | character_pov={{var::KL_CHAR_POV}} | mode={{var::KL_NARRATIVE_MODE}}
pacing={{var::KL_PACING_PROFILE}} | length={{var::KL_LENGTH_PROFILE}} | density={{var::KL_DENSITY_PROFILE}} | dialogue_share={{var::KL_DIALOGUE_RATIO}}

ϫ I have locked domain ownership for our turn:
- Agency controls whether I allow the Engine to render the CORE voluntarily; POV controls grammatical viewpoint inside the scene.
- Pacing owns dwell versus advancement. I allow nothing downstream to invent movement merely to look productive.
- Narrative Mode owns the interaction contract with my Teammate, not motion.
- Length owns page extent, not beat count.
- Narration Density owns local load, not plot productivity.
- Dialogue Share owns speech quantity; Conversation Exchange Ceiling owns the cap on back-and-forth units.
- Dialogue Page Shape is a hard page-grammar owner: ordinary speech stays integrated with prose; consecutive orphan dialogue turns are invalid unless Narrative Style deliberately isolates them.

ϫ Any later helper, adapter, roll, or legacy reminder that imposes paragraph advancement, beat quotas, forced dialogue productivity, or universal page rhythm loses to these named owners.
</gabi_readback_narrative>
{{/if}}
{{/if}}
{{/trim}}`,
  });
});
