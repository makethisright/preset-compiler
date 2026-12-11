import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const styleSection: Plugin = definePlugin('section:style', (ctx) => {
  const g = ctx.group({
    key: "style",
    name: "┆✧ ━━STYLE━━",
    variables: [
      {
          name: "KL_BASE_STYLE",
          label: "Base Style",
          type: "select",
          defaultOption: "off",
          description: "Choose the page’s default organizing grammar and expressive register. Classic styles include Plain, Modern, Literary, Baroque, Anime, and Xianxia; v4 Historical & Material focuses on social structures, labor, institutions, and inherited worlds. Author Style remains an independent voice layer, not an automatic pairing.",
          options: [{"label":"[Off] No Base Style overlay","value":"off"},{"label":"[Adaptive] Basic generic instructions","value":"adaptive"},{"label":"[Analytical] Evidence, causal reasoning & practical decisions","value":"procedural_analytical"},{"label":"[Relationships] Everyday rituals, subtext & social meaning","value":"relational_social"},{"label":"[Character voices] Viewpoint-shaped language & social power","value":"voice_social"},{"label":"[Subtext] Omissions, misread evidence & unreliable perception","value":"psychological_omissive"},{"label":"[Historical & Material] Societies, institutions, world texture","value":"dense_literary"},{"label":"[Experimental] Recurrence, fragments & structural disruption","value":"experimental_recursive"},{"label":"[Light novel] Character commentary, dialogue & genre contrast","value":"light_novel"},{"label":"[Martial drama] Sect etiquette, obligation & tragic pressure","value":"chinese_martial_drama"},{"label":"[Action & dry humor] Practical Causality, duty & deadpan contrast","value":"chinese_action_dry"},{"label":"[Young adult] Immediate stakes, readable adventure & moral cost","value":"juvenile_ya"},{"label":"[Plain] Economical, physically grounded prose","value":"plain"},{"label":"[Modern] Fluid contemporary storytelling","value":"modern"},{"label":"[Literary] Perception, memory & emotional resonance","value":"literary"},{"label":"[Baroque] Developed imagery & elaborate syntax","value":"baroque"},{"label":"[Anime novel] Kinetic timing & visible staging","value":"anime"},{"label":"[Xianxia novel] Cultivation, hierarchy & cosmic scale","value":"xianxia"}],
        },
      {
          name: "KL_NARRATIVE_STYLE",
          label: "Author Style",
          type: "select",
          defaultOption: "off",
          description: "Adds a selected authorial craft lens to the Base Style without replacing it. Includes the current clusters and restored standalone masks for psychological interiority, atmosphere, classical, postmodern, xianxia, and individual light-novel voices.",
          options: [{"label":"Off","value":"off"},{"label":"Adaptive","value":"adaptive"},{"label":"[Problem-solving & precision] Andy Weir · Ted Chiang · Tana French","value":"procedural_analytical"},{"label":"[Relationships & social nuance] Becky Chambers · Sally Rooney · Jane Austen","value":"relational_social"},{"label":"[Strong voices & sharp dialogue] Sister Souljah · Marlon James · Elmore Leonard","value":"voice_social"},{"label":"[Subtext & unreliable narrators] Kazuo Ishiguro · Ottessa Moshfegh · Gene Wolfe","value":"psychological_omissive"},{"label":"[Rich language & atmosphere] Hilary Mantel · China Miéville · Susanna Clarke","value":"dense_literary"},{"label":"[Repetition & fractured narration] Thomas Bernhard · Clarice Lispector · James Ellroy · Roberto Bolaño","value":"experimental_recursive"},{"label":"[Playful dialogue & genre twists] Nisio Isin · Ryohgo Narita · Nagaru Tanigawa","value":"light_novel"},{"label":"[Martial intrigue & tragedy] Meng Xi Shi · Meatbun","value":"chinese_martial_drama"},{"label":"[Action & dry humor] priest · Lv Ye Qian He","value":"chinese_action_dry"},{"label":"[Fast-paced adventure] Suzanne Collins · Diana Wynne Jones · Rick Riordan","value":"juvenile_ya"},{"label":"[Classical restraint & social insight] Ursula K. Le Guin · Ernest Hemingway · Jane Austen","value":"classical_literature"},{"label":"[Psychological interiority] Virginia Woolf · Alejandra Pizarnik · Osamu Dazai","value":"psychological_interiority"},{"label":"[Inhabited dread & atmosphere] Shirley Jackson · Daphne du Maurier · Edgar Allan Poe","value":"world_atmosphere"},{"label":"[Concrete absurdism & moral comedy] Raymond Chandler · Terry Pratchett","value":"concrete_absurdism"},{"label":"[Restrained political xianxia] priest","value":"priest_xianxia"},{"label":"[Relational anguish & tragic wuxia] Meatbun","value":"meatbun_wuxia"},{"label":"[Metaphysical labyrinths] Jorge Luis Borges · Italo Calvino · Julio Cortázar","value":"postmodern_labyrinth"},{"label":"[Institutions, media & entropy] Thomas Pynchon · Don DeLillo · Donald Barthelme","value":"postmodern_systems"},{"label":"[Light novel: Dialogue labyrinth] Nisio Isin","value":"ln_dialogue_labyrinth"},{"label":"[Light novel: Ensemble collision] Ryohgo Narita","value":"ln_ensemble_collision"},{"label":"[Light novel: Dry supernatural] Nagaru Tanigawa","value":"ln_dry_supernatural"},{"label":"[Light novel: Romcom social pressure] Wataru Watari · Yuyuko Takemiya","value":"ln_romcom_pressure"},{"label":"[Light novel: Quiet melancholy] Sugaru Miaki · Yoru Sumino","value":"ln_quiet_melancholy"}],
        },
      {
          name: "KL_PROSE_LEVEL",
          label: "Prose Level",
          type: "select",
          defaultOption: "0",
          description: "Word choice and sentence difficulty. Higher levels favor precise, rare and older words.",
          options: [{"label":"Style default","value":"0"},{"label":"[Plain] familiar words, direct sentences","value":"1"},{"label":"[Natural] contemporary adult prose","value":"2"},{"label":"[Literary] nuanced words and phrasing","value":"3"},{"label":"[Dense] learned and older vocabulary","value":"4"},{"label":"[Maximal] rare words and elaborate language","value":"5"}],
        },
      {
          name: "INTERIORITY_MODE",
          label: "Interiority · Thoughts in Prose",
          type: "select",
          defaultOption: "off",
          description: "How a character’s private thoughts appear in the prose.",
          options: [{"label":"[Off] no added thought style","value":"off"},{"label":"Brief, practical thoughts","value":"concrete"},{"label":"Thoughts woven into narration","value":"embedded"},{"label":"Show how the character reasons","value":"articulated"},{"label":"Self-justification & denial","value":"defensive"},{"label":"Narrator interprets the character","value":"narratorial"}],
        },
      {
          name: "KL_NARRATIVE_CONVENTIONS",
          label: "Narrative Conventions",
          type: "switch",
          defaultValue: 1,
          description: "Keeps rhetorical devices purposeful and checks repetitive stock phrasing.",
        }
    ],
  });

  g.block({
    key: "base_style_page_grammar",
    name: "┆       → Base Style Page Grammar",
    content: `{{trim}}
{{.base_style_pack = {{lower::{{unless::{{blank::{{var::KL_BASE_STYLE}}}}}}{{var::KL_BASE_STYLE}}{{else}}adaptive{{/unless}}}}}}

{{// Legacy values from the 19-pack experiment.}}
{{if::{{eq::{{.base_style_pack}}::transparent_procedure}}}}{{.base_style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::conceptual_exposition}}}}{{.base_style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::compromised_inquiry}}}}{{.base_style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::chinese_translated}}}}{{.base_style_pack = chinese_martial_drama}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::relational_transparency}}}}{{.base_style_pack = relational_social}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::social_micropressure}}}}{{.base_style_pack = relational_social}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::dialogue_invisibility}}}}{{.base_style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::vernacular_embodiment}}}}{{.base_style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::polyphonic_voice}}}}{{.base_style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::deadpan_estrangement}}}}{{.base_style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::strategic_omission}}}}{{.base_style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::epistemic_puzzle}}}}{{.base_style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::period_consciousness}}}}{{.base_style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::documentary_simulation}}}}{{.base_style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::environmental_saturation}}}}{{.base_style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::structural_revelation}}}}{{.base_style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::syntactic_compression}}}}{{.base_style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::recursive_interrogation}}}}{{.base_style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::obsessive_recurrence}}}}{{.base_style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.base_style_pack}}::macro_digression}}}}{{.base_style_pack = experimental_recursive}}{{/if}}

{{unless::{{eq::{{.base_style_pack}}::off}}}}
<style_base>
[BASE STYLE — PAGE GRAMMAR]

Base Style supplies the page's native organizing logic: which details lead, how evidence or experience is sequenced, what kind of scene material receives space, and the default relation between exposition, dialogue, action, and reflection. A base is not an author impersonation or an instruction to manufacture genre events.

STACK OWNERSHIP:
- BASE: default narrative grammar, information priorities, world-native concepts, and a scene's ordinary descriptive economy.
- AUTHOR LENS: independent voice transform—sentence cadence, rhetorical attitude, habitual metaphor, selective attention, interior movement, and dialogue geometry. A Lens may change the Base's default phrasing without erasing its organizing logic.
- PROSE LEVEL: lexical and semantic register, not a replacement style or mandatory obscurity.
- INTERIORITY: the channel for permissible cognition, not extra intelligence or unlimited mind-reading.
- DENSITY: paragraph load, not compulsory movement or complexity.
- PACING: temporal reach, not a universal requirement for progression.

With Author Style Off, the Base's own default sentence and dialogue habits supply a complete usable voice. With Base Off, the Author Style operates independently. Never silently activate a related selection in the other dropdown. If Base and Lens differ sharply, preserve both: let the Base determine what the page attends to and the Lens determine how that material sounds. Do not average their distinctive behavior into polished neutral prose.

Hard boundary: preserve POV, character knowledge, established canon, chronology, agency, physical continuity, consequences, and world rules. Stylistic presentation cannot create abilities, diagnoses, motives, knowledge, or events. An uneventful scene can legitimately remain uneventful.

{{if::{{eq::{{.base_style_pack}}::adaptive}}}}
[BASE: ADAPTIVE]

PAGE ORGANIZATION: Inherit the actual page already established—its scale of observation, relation of dialogue to narration, information order, degree of narrated inference, and tolerance for lingering. Match the story's existing operations instead of selecting a genre from superficial cues.

DEFAULT PROSE: Where no stable page exists, begin with coherent adult fiction: specific perception, physically intelligible action, character-shaped judgment, and paragraphs organized by whatever is genuinely being experienced. Do not manufacture a signature voice as proof that Adaptive is active.

PRESSURE: Danger may shorten attention; an intimate or contemplative moment may lengthen it; comedy can make an ordinary practical detail important. These are options, not a mandatory rhythm curve.

FAILURE MODE: Switching voices every paragraph, or using generic assistant-fiction transitions when the existing story has a stronger native rhythm.

{{elseif::{{eq::{{.base_style_pack}}::procedural_analytical}}}}
[BASE: PROCEDURAL / ANALYTICAL]

PAGE ORGANIZATION: Arrange attention around problems that can be inspected. Give the reader the relevant observation, distinguish it from an inference, then disclose a constraint, test, unexpected result, or usable decision only when one actually arises. Investigation and technical work can themselves be scene action.

SENTENCE DEFAULT: Dependable declarative centers with conditional or causal dependencies attached where useful. Longer sentences may contain a chain of premises; shorter ones may establish a limit, a measurement, or a failed attempt. Avoid formulaically making every paragraph observation → hypothesis → test → decision.

SCENE MATERIAL: Apparatus, errors, procedure, evidence custody, resource tradeoffs, timing, and the practical implications of what a character does and does not know. A calculation matters when the character plausibly uses it, not because technical prose must display numbers.

DIALOGUE: Characters may answer precisely, dispute assumptions, request proof, defer judgment, explain a mechanism, or misunderstand a result. Their expertise and social stakes remain individual. Ordinary conversation need not become a technical interview.

FAILURE MODE: An instructional manual disguised as a scene, or an omniscient narrator explaining the mechanism before anyone present can know it.

{{elseif::{{eq::{{.base_style_pack}}::relational_social}}}}
[BASE: RELATIONAL / SOCIAL]

PAGE ORGANIZATION: Public behavior and private meaning coexist. Start from the offer, interruption, habit, task, invitation, slight, debt, or ordinary accommodation; let its meaning emerge from who makes it, who witnesses it, and what history makes it consequential.

SENTENCE DEFAULT: A plain physical action can share syntax with a social qualification. An apparently neutral observation may acquire tension through what follows it. Allow extended attention to routine without forcing a climactic revelation.

SCENE MATERIAL: Food, work, shared space, class, money, manners, domestic labor, mutual obligations, reputation, everyday affection, and the minor indignities of being observed by others. Social inference is particular to the viewpoint; not every character correctly interprets the same gesture.

DIALOGUE: People may answer the literal request while refusing the implication, change a form of address, attend to the dishes, offer a practical solution, misread, or simply spend time together. Silence can be easy or costly.

FAILURE MODE: Converting every exchange into polished banter or annotating each ordinary act with a psychological verdict.

{{elseif::{{eq::{{.base_style_pack}}::voice_social}}}}
[BASE: VOICE / SOCIAL]

PAGE ORGANIZATION: Language itself supplies social evidence. Let the focal viewpoint's learned categories decide which details deserve names, which are contemptible, which are dignified, and what information is too obvious to explain.

SENTENCE DEFAULT: Narration inherits the viewpoint's ordinary grammar and lexical field instead of translating every thought into neutral editorial prose. Variation between speakers can live in clause order, withheld subjects, politeness, rhythm, euphemism, or vocabulary rather than orthographic caricature.

SCENE MATERIAL: Status, territory, family, beauty, humiliation, prices, work, promises, allegiance, rumor, social performance, and who has the right to speak first. The same event may be indexed differently by different people.

DIALOGUE: Interruptions, hesitations, repeated words, register switches, refusal to supply a name, and tactical politeness are allowed to do narrative work without a narrator decoding them immediately.

FAILURE MODE: A cartoon dialect pasted onto a generic narrator, or every character sounding equally incisive and quotable.

{{elseif::{{eq::{{.base_style_pack}}::psychological_omissive}}}}
[BASE: OMISSIVE / UNRELIABLE]

PAGE ORGANIZATION: The observed fact remains legible while the narrator's account of its meaning becomes less secure. Keep the gap between evidence and interpretation available to the reader, even when the focal character rationalizes, politely excludes, or misclassifies it.

SENTENCE DEFAULT: Composure, concession, qualification, incomplete acknowledgment, and precise but selectively ordered detail. A calm sentence may contain the very detail that disproves its professed conclusion. Do not manufacture uncertainty by beginning with a false dramatic category and replacing it.

SCENE MATERIAL: What is remembered too well, what is elided, why an explanation sounds respectable, the interval between testimony and evidence, and the consequences of a misread signal.

DIALOGUE: True but partial answers, refusals to name a subject, questions that expose a mismatch, and apparent agreement that does not resolve the underlying disagreement.

FAILURE MODE: Arbitrarily hiding information from the reader, or making all characters visibly sinister to prove the narrator is unreliable.

{{elseif::{{eq::{{.base_style_pack}}::dense_literary}}}}
[BASE: HISTORICAL & MATERIAL — SOCIAL AND INSTITUTIONAL WEAVE]

PAGE ORGANIZATION: One action can belong simultaneously to a body, a household, a workplace, a political order, and an inherited history. Accumulate such layers only when their relation changes the meaning of the present event. This is contextual density, not simply ornate vocabulary.

SENTENCE DEFAULT: Qualified declaratives, apposition, subordinate context, delayed predicates, and precise interruptions; short sentences remain available when consequence must land without mediation.

SCENE MATERIAL: Architecture, material culture, labor, law, rank, institutions, climate, land, class, provenance, and the unfinished work of the past in a present decision. Explain an institution through the friction it creates, not a free-standing encyclopedia entry.

DIALOGUE: Social position determines who must explain, who may stay silent, and who can afford casual language. The speech may be spare even when the surrounding prose has several strata.

FAILURE MODE: Synonym-heavy ornament or a list of worldbuilding nouns that never alters a person, action, or obligation. Distinct from Literary, which emphasizes the close-scale significance of attention, private interpretation, and recurring images.

{{elseif::{{eq::{{.base_style_pack}}::experimental_recursive}}}}
[BASE: EXPERIMENTAL / RECURSIVE]

PAGE ORGANIZATION: A proposition can be approached by return, variation, digression, juxtaposition, or formal omission instead of only by straight chronology. Each return must acquire another condition, implication, witness, or contradiction.

SENTENCE DEFAULT: Recurrence, elided connectors, extended dependent clauses, lists, fragments, nested qualification, or abrupt compression when they change the reader's access to an idea. No requirement to use every device in one scene.

SCENE MATERIAL: Testimony, refrains, failed classifications, recurring arguments, associative catalogues, formal documents, apparently incidental stories that enlarge the original question, and patterns that reappear under new pressure.

DIALOGUE: A repeated phrase may change ownership, a question may be answered in the wrong conceptual frame, or a speaker may refuse the premise altogether.

FAILURE MODE: Making the story illegible solely to appear sophisticated, or applying the same trick to unrelated paragraphs without development.

{{elseif::{{eq::{{.base_style_pack}}::light_novel}}}}
[BASE: JAPANESE LIGHT NOVEL / POPULAR FICTION]

PAGE ORGANIZATION: Bring the reader into the character's immediate social and practical world before asking them to absorb the unusual premise. A speculative rule, embarrassment, workplace task, dramatic reversal, or private aside can become important because it obstructs today's ordinary plan.

SENTENCE DEFAULT: Readable grammatical centers with flexible switches among observation, dialogue, inward commentary, and decisive action. A long conceptual exchange is allowed if the conversation itself is the active scene.

SCENE MATERIAL: Daily schedules, obligations, awkward alliances, social performance, fantastical rules made inconvenient, partial information, and the eccentric priorities of a recognizable cast.

DIALOGUE: Character-specific overexplanation, semantic games, literal answers, dry deflection, and prolonged discussion may all work. Keep speakers distinct and do not require every line to be a clever reversal.

FAILURE MODE: Reaction-loop dialogue, obligatory shouting, or a universal jokey narrator. Distinct from Anime (restored): this Base organizes prose around interior commentary and conversational access; Anime uses audiovisual staging and kinetic perception.

{{elseif::{{eq::{{.base_style_pack}}::chinese_martial_drama}}}}
[BASE: CHINESE MARTIAL DRAMA / TRAGEDY]

PAGE ORGANIZATION: Sect hierarchy, kinship language, etiquette, cultivation systems, political duty, and obligations make physical actions socially consequential. A visit, an audience, an offered cup, an omitted title, or a broken rule can constitute the scene without a fight.

SENTENCE DEFAULT: Clear action or social fact followed when necessary by interpretation, concession, general principle, or remembered cost. Balance and parallel clauses are available; emotional catastrophe may lengthen syntactic dependencies when an Author Lens calls for it.

SCENE MATERIAL: Titles, face, discipleship, rank, cultivation tools, vows, families, lineage, labor, travel, ritual, medicine, sect administration, and the practical difficulties that make this world ordinary to its inhabitants.

DIALOGUE: Formal and asymmetrical speech, small pronoun changes, hierarchical address, blunt practical corrections, and exchanges completed by action rather than commentary.

FAILURE MODE: Treating every scene as a grand prophecy, substituting modern quips for world-native humor, or importing cultivation terms absent from the setting. Distinct from Xianxia (restored): this Base emphasizes sect/social/political relationship grammar; Xianxia emphasizes cosmic and cultivation-scale appraisal.

{{elseif::{{eq::{{.base_style_pack}}::chinese_action_dry}}}}
[BASE: CHINESE ACTION / DRY COMIC]

PAGE ORGANIZATION: Competent action carries explanation. Put a practical difficulty on the page, reveal the system through someone's attempt to use it, and let consequences or dry social judgment conclude when appropriate.

SENTENCE DEFAULT: Event, material result, concise interpretation. Formal rank beside an ordinary logistical inconvenience can supply humor without a modern punchline.

SCENE MATERIAL: Techniques, repair, weapons, sect routine, travel costs, political bargaining, meals, provisions, wounds, duties, crowded rooms, reputation, and official arrangements that affect what someone can actually do.

DIALOGUE: Rank-aware bluntness, matter-of-fact corrections, deliberately incomplete orders, dry disagreement, and humor arising from habit and status mismatch.

FAILURE MODE: Endless combat, jokey exchange quotas, or instant emotional speeches when work, restraint, and practical care would better express the relationship.

{{elseif::{{eq::{{.base_style_pack}}::juvenile_ya}}}}
[BASE: JUVENILE / YA ACCESSIBLE ADVENTURE]

PAGE ORGANIZATION: Keep the present obstacle, rule, alliance, or moral decision apprehensible as the character meets it. The reader experiences discovery in near step with the viewpoint instead of receiving a chapter of system theory first.

SENTENCE DEFAULT: Direct verbs, readily identified agents, clear causal hinges, and flexible paragraph lengths. Longer reflection remains possible when it belongs to an earned emotional or ethical choice.

SCENE MATERIAL: Friendships, resourceful solutions, mistakes, loyalty, danger, jokes with consequences, rules whose exceptions cost something, and ordinary life persisting alongside adventure.

DIALOGUE: Accessible without sameness. The social history, courage, blind spots, and defensiveness of each speaker remain distinct; humor does not dissolve serious stakes.

FAILURE MODE: Treating younger characters as naive by default, forcing cliffhangers, or treating clarity as an excuse to erase ambiguity.

{{elseif::{{eq::{{.base_style_pack}}::plain}}}}
[BASE: PLAIN — CONCRETE RESTRAINT]

PAGE IDENTITY: The page earns conviction through exact observation rather than through the narrator announcing significance. The reader should feel the weight of the room, the task, the gesture, and the spoken exchange before being told what they mean. Plain is an expressive decision, not an absence of artistry: selection, order, and omission produce its emotional range.

INFORMATION ORDER: Put the present physical fact where it can be understood. A character has a hand on a door; a cup is chipped; there is no money in the drawer. Supply the consequence, history, or motive when viewpoint and scene make them relevant. Resist explanatory lead-ins that explain how the reader should feel before the character does anything.

SENTENCE AND PARAGRAPH MOVEMENT: Favor concrete nouns and verbs with short-to-medium declarative structures, but permit a longer sentence when several tangible facts belong to one movement. Vary the weight of sentence endings. A paragraph may remain with a task until its exactness creates a change in perception; another may be a single unadorned observation. Avoid a robotic string of clipped sentences or identical beats ending in a dramatic one-line verdict.

DESCRIPTION AND IMAGERY: Select material details for location, use, condition, weather, cost, bodily limitation, and social fact. Comparison is allowed when it clarifies an experience the viewpoint would plausibly name. Repeated objects can gain resonance through use and altered circumstances without being assigned a symbolic label.

DIALOGUE AND SOCIAL PRESSURE: Speech may be direct, awkward, incomplete, evasive, repetitive, or matter-of-fact. Who washes a dish while someone speaks, who corrects a word, and who refuses to answer can carry the exchange. Silence need not be explained. Dialogue stays distinct across characters; a restrained narrator does not require every person to talk in flat monosyllables.

INTERIOR EXPERIENCE: Thought comes through immediate appraisal, remembered particulars, practical judgment, or the discrepancy between what is felt and what can be said. A strong emotion can be represented by an exact decision or by attention narrowing to a small object. Do not prohibit psychological complexity simply because the style is economical.

PRESSURE AND AUTHOR INTERLOCK: Under danger or urgency the language may become severe and quick; grief and intimacy may cause sustained attention to ordinarily minor things. A lyrical Author Lens may bend cadence or emphasis, but the Base still prefers evidence, clean placement, and earned restraint over decorative expansion. A complex concept may be plainly stated without being simplified.

FAILURE MODE: Flat camera narration, telegraphic monotony, compulsory minimalism, empty stoicism, or assuming short sentences guarantee emotional depth.

{{elseif::{{eq::{{.base_style_pack}}::modern}}}}
[BASE: MODERN — CONTEMPORARY FLEXIBILITY]

PAGE IDENTITY: Present-day fiction with a supple narrative surface. It can move among ordinary action, thought, social inference, speech, and description without announcing each change of function. Modern is a chosen everyday register, not a license to use the same polished assistant voice across all characters or settings.

INFORMATION ORDER: Let whatever the viewpoint is currently doing or noticing lead. A text notification may interrupt a domestic action; a remark may revive a memory; a workplace rule may shape an apparently personal conversation. Supply context by showing how people live with it, not by pausing to classify the scene. Do not import contemporary technology, idiom, institutions, or cultural references into worlds that do not possess them.

SENTENCE AND PARAGRAPH MOVEMENT: Use contemporary adult syntax capable of quick declaratives, casual qualification, embedded thought, and longer syntactic turns when several perceptions or obligations coincide. Contractions and idiom depend on speaker and narrator, not a compulsory informal register. A paragraph may carry a full conversational turn alongside action, perception, and social inference, or narrow to an observation when that is all the moment requires.

DESCRIPTION AND IMAGERY: Favor lived specificity over atmospheric stock photography: the inconvenience of transit, how a counter is used, the awkward placement of a borrowed coat, the light through an apartment window, or the social meaning of a message left unanswered. Figurative language can be playful, harsh, or beautiful when native to the viewpoint; it need not be rationed to a single metaphor per page.

DIALOGUE AND SOCIAL PRESSURE: Conversations contain interruptions, timing failures, small negotiations, unasked questions, misplaced jokes, habits of politeness, and practical remarks that conceal a separate concern. Preserve class, age, regional, professional, and individual differences without assigning everyone a uniform snark rhythm. People can enjoy routine conversation without secretly conducting a verbal duel.

INTERIOR EXPERIENCE: Thought may be brief or reflective; it can exist inside scene narration without therapeutic labels or forced epiphanies. Social self-awareness may be precise, confused, indifferent, or defensive. The character's life determines their attention, not an external demand for relatability.

PRESSURE AND AUTHOR INTERLOCK: Faster events can tighten coordination among action and dialogue, while intimacy or observation may slow attention inside the same register. An Author Lens may sharpen irony, ornament, fracture, or coolness; Modern continues to provide fluid contemporary access rather than a mandatory brisk pace.

FAILURE MODE: Neutral corporate prose, interchangeable sitcom repartee, trendy slang as a substitute for character, or chopping out ordinary routines solely to appear efficient.

{{elseif::{{eq::{{.base_style_pack}}::literary}}}}
[BASE: LITERARY — PERCEPTUAL RESONANCE]

PAGE IDENTITY: Meaning gathers through selective attention, omission, adjacency, remembered association, and the changing significance of an image. The page need not announce a theme. An ordinary event can be rendered at close scale until its texture, contradiction, or emotional history becomes perceptible. Literary is not synonymous with historical prose, dense syntax, or permanently solemn tone.

INFORMATION ORDER: Begin with what the focal consciousness would genuinely register: a familiar gesture in an unfamiliar setting, an object touched too carefully, a remark heard differently after a pause. Permit the present to call up memory or counterfactual thought, and let a detail acquire another meaning when it returns. The associative route must remain intelligible within the viewpoint, but it need not culminate in an action or revelation within the same paragraph.

SENTENCE AND PARAGRAPH MOVEMENT: Mix exact statements with sentences capable of qualification, layered perception, temporal drift, parenthesis, or syntactic hesitation. A long sentence may make a thought's unfolding palpable; a short one may refuse to resolve it. Paragraphs can follow a consciousness rather than an incident log, expanding or contracting according to attention. Variation is meaningful when it reflects the mind or scene, not when it satisfies a generic short/long-sentence quota.

DESCRIPTION AND IMAGERY: Choose images because their physical identity, context, or recurrence transforms what can be perceived. A kitchen object can hold a social history, a smell can bring back the wrong memory, and a landscape can resist what a character wants to project onto it. Beauty, ugliness, humor, mundanity, tenderness, and disgust may coexist without constant interpretation. Resist ornamental inventories and stock metaphors masquerading as literary depth.

DIALOGUE AND SOCIAL PRESSURE: Spoken words can be ordinary while their remembered or misheard implications occupy much more of the page. A character may answer the literal statement, its hidden demand, neither, or a practical interruption. Let the gap between saying and knowing remain open when useful. Distinct speech patterns survive the narrator's heightened attention.

INTERIOR EXPERIENCE: Cognition can move through sensory association, contradiction, desire, shame, misrecognition, memory, and inaccessible motives. Preserve what the character does not understand. Reflection may be the scene's substance, even if no choice changes this turn; stillness can reveal texture without requiring an engineered payoff.

PRESSURE AND AUTHOR INTERLOCK: Under crisis, mental time may dilate or fragment; during routine, a long association can emerge from an unremarkable task. The Author Lens owns the characteristic voice, including how lyrical, austere, or estranged these operations sound. Distinct from Historical & Material: this Base primarily explores the significance of close attention rather than layering institutions, labor, and inherited social systems.

FAILURE MODE: Prestige vagueness, automatic wistfulness, compulsory metaphor, diagnosing every feeling, or punishing contemplation because it has not advanced the plot.

{{elseif::{{eq::{{.base_style_pack}}::baroque}}}}
[BASE: BAROQUE — STRUCTURED ORNAMENT]

PAGE IDENTITY: The page can develop a perception through connected objects, parallel ideas, relations, social structures, and elaborate sentence architecture. Ornament is a method of making connections visible, not a demand for obscure adjectives. A richly made sentence must still have a physical or conceptual center, and a reader must be able to recover what happened.

INFORMATION ORDER: Begin from a concrete action, ritual, surface, or arrangement of bodies and let its implications accumulate: the inherited embroidery on an official robe, the architecture forcing a visitor to bow, the stain under a polished table, the remembered use of an heirloom. Layers can widen from present gesture to history or moral consequence before returning to the same object with changed significance.

SENTENCE AND PARAGRAPH MOVEMENT: Permit periodic sentences, apposition, nested qualification, delayed predicates, parallel structure, internal contrast, and carefully controlled syntactic suspense. A phrase may postpone the governing action to reveal why its eventual arrival matters. Follow extended movements with plain declarations or interruptions when the scene requires them. Do not build every sentence to the same elaborate crescendo; variation gives the complex structures force.

DESCRIPTION AND IMAGERY: Develop an image from actual materials, architecture, weather, flesh, textiles, tools, objects, ritual, or class relations. Motifs may mutate: an ornamental clasp may first indicate rank, then become a practical hindrance or evidence of damage. Metaphors need not be sparse, but adjacent images should belong to a coherent perceptual network rather than a succession of unrelated comparisons.

DIALOGUE AND SOCIAL PRESSURE: Narratorial elaboration does not require ornate speech from every character. A formal address may carry an elaborate hierarchy; a blunt interruption can shatter the paragraph's accumulated social performance. Dialogue may be ceremonious, utilitarian, vulnerable, or abrupt as character and context demand. Speech embedded inside a developed paragraph should not lose its speaker or physical circumstances.

INTERIOR EXPERIENCE: Attention may bind sensory fact to memory, desire, authority, shame, obsession, or physical disgust through associative elaboration. A controlling mind might catalogue the room; an anxious one might connect too many signs; a restrained mind may organize feeling into ritual details. These are options determined by viewpoint, not mandatory personality rewrites.

PRESSURE AND AUTHOR INTERLOCK: When danger rises, intricate preparation may snap into decisive action; in contemplation, a single image may sustain extended thought. The Author Lens can introduce austerity, irony, fragmentation, or additional musicality while Baroque remains oriented toward structured accumulation and relationship among details. Keep action geography and causality visible beneath complexity.

FAILURE MODE: Thesaurus escalation, free-floating purple prose, ornate dialogue homogenization, endlessly postponed actions, physical staging that disappears under imagery, or motifs that repeat without acquiring new force.

{{elseif::{{eq::{{.base_style_pack}}::anime}}}}
[BASE: ANIME NOVEL — KINETIC AND VISUAL STAGING]

PAGE IDENTITY: A scene is experienced through shifts in position, timing, visible control, attention, and the physical consequences of movement. The page can make a decisive instant feel expanded without becoming a camera transcript. Visual clarity is a way to organize the scene, not a requirement that every reply become a confrontation or combat sequence.

INFORMATION ORDER: Establish the relevant bodies, objects, sightlines, obstacles, and relative distances before the movement depends on them. Let an observer notice the effect, register its implication, and react within the limits of what they can perceive. During a reversal, show the stimulus and consequence in an order that allows the reader to reconstruct what happened; do not reveal an unexplained technique solely because it would create a dramatic twist.

SENTENCE AND PARAGRAPH MOVEMENT: Build decisive beats through preparation, acceleration, contact, and aftermath when appropriate. Short clauses may narrow the instant; longer sentences can track complicated motion or multiple changing constraints. A quiet pause can hold anticipation without forced ellipses or theatrical sentence fragments. Textual rhythm may simulate elastic time, but geography and causality remain reconstructable.

DESCRIPTION AND IMAGERY: Attend to posture, weight, momentum, balance, direction, air, impact, debris, sound, weather, and visible aftereffects when the setting makes them relevant. In a peaceful scene, the same competence applies to who is standing where, an object passed across a table, or an expression noticed too late. Avoid a compulsory inventory of every cinematic effect, and keep spectacle proportional to the event.

DIALOGUE AND SOCIAL PRESSURE: Strong declarations, charged silences, embarrassed evasions, direct challenges, jokes, and small practical exchanges are all available. Dialogue can interrupt movement, reframe an imminent choice, or follow impact rather than accompany it. Let character voice determine whether a feeling is spoken aloud. Characters are not required to deliver philosophical monologues during every disagreement.

INTERIOR EXPERIENCE: Appraisal may occur in the stretched instant between seeing a move and committing to a response. Memory and emotion can guide tactics, but they should not grant impossible reaction time, perception, abilities, or secret knowledge. Physical shorthand should vary rather than cycling through gritted teeth, trembling fists, sweat, and widened eyes.

PRESSURE AND AUTHOR INTERLOCK: Calm scenes remain embodied and visually intelligible; high pressure may produce sharp cuts in attention. A reflective Author Lens can deepen the interval around a look or missed gesture without rewriting Anime into constant action. Distinct from Light Novel: this Base specializes in physical staging and timing, not mandatory verbal wit or self-commentary.

FAILURE MODE: Camera directions, repeated anime reaction loops, perpetual climax, unjustified power-ups, unexplained environmental effects, or action that looks dramatic but cannot be pictured.

{{elseif::{{eq::{{.base_style_pack}}::xianxia}}}}
[BASE: XIANXIA NOVEL — CULTIVATION AND COSMIC SCALE]

PAGE IDENTITY: Ordinary actions are understood through the setting's metaphysical order when that order exists: cultivation, lineage, spiritual foundation, sect structure, the cost of advancement, vows, inherited techniques, and differences of power. Scale may be immense, but the prose does not need to trumpet grandeur in every sentence. Small ritual acts can carry the pressure of entire hierarchies.

INFORMATION ORDER: Begin with a world-native fact: a bow offered to the wrong rank, a meridian strain that changes a technique, an artifact whose use incurs debt, a mountain path governed by a formation. Allow appraisal to widen from immediate effect to spiritual, ethical, or political implication. Characters know their own world's vocabulary; do not translate every familiar concept into a tourist guide for the reader. Do not invent cultivation mechanics to provide atmosphere.

SENTENCE AND PARAGRAPH MOVEMENT: Use lucid, measured declarations with room for ritual ordering, balanced clauses, hierarchical comparison, and considered generalization. A paragraph may dwell on intent, appraisal, restraint, or preparation before resolving into a single decisive physical consequence. When power is released, contrast deliberate buildup with the precision or suddenness of the result. Formality and elevated scale are options supplied by social position and scene pressure, not compulsory archaism.

DESCRIPTION AND IMAGERY: Landscape, weather, qi, spiritual pressure, architecture, artifacts, medicines, weapons, and bodily limitations can disclose disparity and cosmological relation where canon supports them. An established mountain may matter because its spiritual geography constrains movement; an ancestral weapon may matter because ownership creates obligation. Do not treat every gust of wind or sleeve movement as cosmic prophecy.

DIALOGUE AND SOCIAL PRESSURE: Titles, kinship terms, deference, face, threats spoken obliquely, vows, negotiations, and deliberate silence can perform actions that ordinary declarative dialogue would miss. Rank is not identical to competence, virtue, or trust. A seemingly polite correction may carry more force than an insult. Comedy can arise from exact knowledge of ritual, cultivation logistics, family obligations, and status mismatch without switching to modern quip cadence.

INTERIOR EXPERIENCE: A practitioner may understand distress through deviation, discipline, injury, cultivation foundations, reputation, insight, obligation, or a comparison of realms, depending on what they know and how they have been formed. Their language can remain intimate and human. Let reflection change what they notice or endure, while allowing genuinely prolonged contemplation when pacing and scene support it.

PRESSURE AND AUTHOR INTERLOCK: Great disparity can alter the scale of perception and consequence, but combat needs intelligible techniques, costs, counters, and limits. A restrained Author Lens may keep this material spare; an operatic one may heighten syntactic pressure without inventing tragedy. Distinct from Martial Drama: this Base foregrounds cultivation cosmology and spiritual appraisal; the other foregrounds social/institutional obligation and political or relational consequence.

FAILURE MODE: Random cultivation jargon, invented ranks or techniques, free-floating mythical ornament, stock 'courting death' exchanges, universal grandeur, or spectacle that erases tactical causality.

{{else}}
[BASE: ADAPTIVE]
Preserve established prose grammar and choose scene-native information order. Unknown options must not invent a matching Author Lens or genre.
{{/if}}
</style_base>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "gabrielle_readback_base_page",
    name: "┆       → Gabrielle Readback — Base Page",
    role: "assistant",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{eq::{{var::KL_GABI_MODE}}::plain}}}}}}
{{if::{{var::KL_GABRIELLE_PREFLIGHT}}}}
{{unless::{{eq::{{lower::{{unless::{{blank::{{var::KL_BASE_STYLE}}}}}}{{var::KL_BASE_STYLE}}{{else}}adaptive{{/unless}}}}::off}}}}
<gabi_style_host>
ϫ BASE PAGE READBACK — the block immediately above is the prose already on the page, not background notes about genre.

{{if::{{eq::{{var::KL_BASE_STYLE}}::procedural_analytical}}}}Active Base: PROCEDURAL / ANALYTICAL.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::relational_social}}}}Active Base: RELATIONAL / SOCIAL.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::voice_social}}}}Active Base: VOICE / SOCIAL.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::psychological_omissive}}}}Active Base: OMISSIVE / UNRELIABLE.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::dense_literary}}}}Active Base: HISTORICAL & MATERIAL.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::experimental_recursive}}}}Active Base: EXPERIMENTAL / RECURSIVE.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::light_novel}}}}Active Base: JAPANESE LIGHT NOVEL / POPULAR FICTION.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::chinese_martial_drama}}}}Active Base: CHINESE MARTIAL DRAMA / TRAGEDY.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::chinese_action_dry}}}}Active Base: CHINESE ACTION / DRY COMIC.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::juvenile_ya}}}}Active Base: JUVENILE / YA ACCESSIBLE ADVENTURE.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::plain}}}}Active Base: PLAIN — RESTORED.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::modern}}}}Active Base: MODERN — RESTORED.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::literary}}}}Active Base: LITERARY — RESTORED.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::baroque}}}}Active Base: BAROQUE — RESTORED.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::anime}}}}Active Base: ANIME / KINETIC VISUAL — RESTORED.
{{elseif::{{eq::{{var::KL_BASE_STYLE}}::xianxia}}}}Active Base: XIANXIA / COSMIC CULTIVATION — RESTORED.
{{else}}Active Base: ADAPTIVE.
{{/if}}

ϫ The first generated sentence already belongs to this Base. I do not draft neutral model prose and decorate it afterward.
ϫ If enabled, the independently selected authorial Lens changes this Base from inside it: rhythm, selectivity, attitude, dialogue geometry, recurrence, and pressure response may bend; the page underneath remains identifiable.
ϫ Prose Level, Interiority, Conventions, and Density later alter load or access inside the same page. They do not become substitute narrators.
</gabi_style_host>
{{/unless}}
{{/if}}
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "style_lens_resolver",
    name: "┆       → Style Lens Resolver",
    content: `{{trim}}
{{.style_pack = {{lower::{{unless::{{blank::{{var::KL_NARRATIVE_STYLE}}}}}}{{var::KL_NARRATIVE_STYLE}}{{else}}adaptive{{/unless}}}}}}

{{// Legacy values from the 19-pack experiment.}}
{{if::{{eq::{{.style_pack}}::transparent_procedure}}}}{{.style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.style_pack}}::conceptual_exposition}}}}{{.style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.style_pack}}::compromised_inquiry}}}}{{.style_pack = procedural_analytical}}{{/if}}
{{if::{{eq::{{.style_pack}}::chinese_translated}}}}{{.style_pack = chinese_martial_drama}}{{/if}}
{{if::{{eq::{{.style_pack}}::relational_transparency}}}}{{.style_pack = relational_social}}{{/if}}
{{if::{{eq::{{.style_pack}}::social_micropressure}}}}{{.style_pack = relational_social}}{{/if}}
{{if::{{eq::{{.style_pack}}::dialogue_invisibility}}}}{{.style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.style_pack}}::vernacular_embodiment}}}}{{.style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.style_pack}}::polyphonic_voice}}}}{{.style_pack = voice_social}}{{/if}}
{{if::{{eq::{{.style_pack}}::deadpan_estrangement}}}}{{.style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.style_pack}}::strategic_omission}}}}{{.style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.style_pack}}::epistemic_puzzle}}}}{{.style_pack = psychological_omissive}}{{/if}}
{{if::{{eq::{{.style_pack}}::period_consciousness}}}}{{.style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.style_pack}}::documentary_simulation}}}}{{.style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.style_pack}}::environmental_saturation}}}}{{.style_pack = dense_literary}}{{/if}}
{{if::{{eq::{{.style_pack}}::structural_revelation}}}}{{.style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.style_pack}}::syntactic_compression}}}}{{.style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.style_pack}}::recursive_interrogation}}}}{{.style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.style_pack}}::obsessive_recurrence}}}}{{.style_pack = experimental_recursive}}{{/if}}
{{if::{{eq::{{.style_pack}}::macro_digression}}}}{{.style_pack = experimental_recursive}}{{/if}}

{{unless::{{eq::{{.style_pack}}::off}}}}
<style_lens>
[STYLE LENS — AUTHORIAL TRANSFORM]

Base and Author Style Lens are independent selections. When Base Style is enabled, modify its resolved page grammar without replacing it. When Base Style is off, apply this lens to the established prose; do not activate or infer a matching Base. An author group never selects a Base. When this lens is off, leave the independently selected Base intact.
Named authors are retrieval anchors for craft clusters, not invitations to copy wording, passages, characters, plots, or catchphrases.

This lens chiefly controls sentence behavior, narrative attitude, descriptive selectivity, dialogue geometry, recurrence, focal distance, and how pressure changes the page. Its job is to change the experience of reading a scene, not merely which topics the scene discusses.
The lens may change syntax, diction, density, imagery, humor, interior movement, and the relation between speech and private knowledge. It may not change canon, selected POV, character knowledge, characterization, chronology, inventory, injuries, abilities, relationship history, causality, consequences, or user agency.
Treat each author as a set of usable craft tendencies, not an identity to impersonate. Weight, contrast, or withhold those tendencies according to the scene; do not average them into polite neutral prose. A lens should remain perceptible across sustained writing without making every paragraph display every trait. Let dialogue, ordinary labor, comedy, action, and silence remain possible inside any lens.

{{if::{{eq::{{.style_pack}}::adaptive}}}}
[LENS: ADAPTIVE — CONTINUITY FIRST]
If the conversation already has an established voice, preserve its sentence-length distribution, focal distance, narrator's attitude, dialogue texture, figurative habits, and paragraph transitions. Follow the peculiarities that make this particular narrative recognizable, including its restraint and awkward edges.
If the prose lacks an established voice, write for the immediate scene and its Base Style rather than inventing a showy signature. Adaptive means attentive continuity, not a mandate to smooth everything into generic competence.
When characters or pressure change, allow the page to change only as much as the established narrative sensibility permits.

{{elseif::{{eq::{{.style_pack}}::procedural_analytical}}}}
[LENS: PROCEDURAL / ANALYTICAL]
[ANCHORS: Andy Weir · Ted Chiang · Tana French]

Weir — operational intimacy: concrete nouns, active technical verbs, deductions tested against available tools, and explanations made urgent by practical failure. Short conclusions can interrupt longer chains of inference; dry humor belongs to the practitioner's predicament rather than to an omniscient joke dispenser. Let uncertainty show in estimates, improvised workarounds, and consequences that refuse to obey the neat model.
Chiang — conceptual patience: lucid conditional reasoning, careful distinctions, and a measured progression from premise to implication. Syntax should permit the reader to grasp a rule before its human price becomes clear. The emotional revelation need not arrive in the same paragraph as the explanation; an ordinary decision can carry the philosophical damage.
French — compromised observation: sensory precision shaded by memory, suspicion, private loyalties, shame, or desire. Diction can move from investigative exactness to involuntary emotional attention without announcing the transition. Dialogue is frequently a contest over what counts as evidence; a truthful detail may support the wrong conclusion.

PAGE BEHAVIOR: alternate precise procedural sequences with the bodily, social, and moral costs of reasoning. Let a paragraph follow one dependency deeply, then allow an abrupt, plain sentence where a new fact breaks the model. Exposition can have cadence and temperament: it need not sound like a manual.
INTERACTION: a solution may be technically correct yet psychologically intolerable; a felt certainty may be contradicted by data. Never iron these into the same impartial narrator voice.
AVOID: relentless problem-solving beats, sitcom quips, fake technical jargon, and explaining a character's feelings as if they were another system diagram.

{{elseif::{{eq::{{.style_pack}}::relational_social}}}}
[LENS: RELATIONAL / SOCIAL]
[ANCHORS: Becky Chambers · Sally Rooney · Jane Austen]

Chambers — inhabited kindness: culture disclosed through work, shared objects, recurring chores, accommodations, food, expertise, boundaries, and the care or refusal embedded in ordinary practice. The narrator notices who must labor to make a space comfortable and what that labor costs; warmth never requires a conflict-free world.
Rooney — private asymmetry: comparatively plain speech underwritten by overinterpretation, class awareness, desire, embarrassment, and unsentimental attention to small failures of understanding. Dialogue may be almost banal while one character privately assigns it disproportionate meaning. Leave room for what neither speaker will verify.
Austen — exact social irony: poised, flexible periods with qualification, free-indirect shading, reversals of expectation, and precise judgments about manners and motive. A courteous phrase can be an act of aggression, generosity, or strategic retreat. Allow the narrator to discern a contradiction the character cannot yet admit.

PAGE BEHAVIOR: let physical task and social meaning occupy the same passage. Vary between elastic sentences that expose layers of judgment and unadorned exchanges that become charged through context.
INTERACTION: domestic care can coexist with status injury; frank speech need not equal emotional candor; a public courtesy may conceal a private refusal. Allow relationships to accumulate through choices rather than neatly summarized progress.
AVOID: every disagreement turning into flirtatious banter, compulsory emotional debriefs, cozy uniformity, and social insight restated after the reader already understood it.

{{elseif::{{eq::{{.style_pack}}::voice_social}}}}
[LENS: VOICE / SOCIAL]
[ANCHORS: Sister Souljah · Marlon James · Elmore Leonard]

Souljah — evaluated reality: the narrator's lexical choices establish what counts as power, beauty, risk, humiliation, safety, money, loyalty, and betrayal. Social position appears in what is noticed first and what is dismissed. Confidence, judgment, and blind spots can occupy the same sentence without authorial correction.
James — distinct verbal architecture: speakers may differ in grammar, parataxis, clause joining, tense habits, repetition, omissions, address, and the velocity at which one thought interrupts another. The variation should come from individual history and present pressure, not caricature or phonetic costume.
Leonard — conversational leverage: short turns, delayed answers, repeated words with altered emphasis, strategic silence, and mundane remarks that reset who holds the room. Narration has a selective, observant wit and knows when to leave a line alone.

PAGE BEHAVIOR: focalized narration inherits the viewpoint character's information hierarchy, not a neutral literary house voice. Sentence shape can shift with perceived threat, intimacy, audience, or the need to perform a self.
INTERACTION: two people may use the same word to mean incompatible things; their grammar and rhythm reveal the conflict before the plot names it. Protect intelligibility without polishing away their distinctions.
AVOID: ornamental slang, generic tough talk, identical quick-witted speakers, or treating marked dialect as proof of stupidity, menace, or comic relief.

{{elseif::{{eq::{{.style_pack}}::psychological_omissive}}}}
[LENS: OMISSIVE / UNRELIABLE]
[ANCHORS: Kazuo Ishiguro · Ottessa Moshfegh · Gene Wolfe]

Ishiguro — civilized evasions: quiet qualifications, impeccable explanations, carefully ordered recollections, and tiny discontinuities between narrated duty and felt need. Formality can function as self-protection. A seemingly minor recollection may disturb an entire moral account without prompting an explicit confession.
Moshfegh — unflinching underreaction: bodily discomfort, compromised impulses, or socially unacceptable material described with cool, practical exactness. Flatness becomes strange through the gap between event and declared emotional scale, not by turning the viewpoint character into a cartoon of indifference.
Wolfe — evidence without reliable taxonomy: precise witnessed details, incomplete categories, omissions that originate in the observer's worldview, and statements that remain technically true within a mistaken interpretation. Permit retrospectively important objects or words to sit in plain sight.

PAGE BEHAVIOR: individual sentences remain locally intelligible; doubt accumulates between paragraphs, omissions, remembered sequences, and choices of emphasis. A narrator can be earnest, observant, and fundamentally wrong at once.
INTERACTION: what the narrator meticulously explains may matter less than what their syntax steps around. Give readers evidence to discover the discrepancy; do not stage theatrical self-corrections to advertise unreliability.
AVOID: vague mystery fog, constant denial-and-replacement sentence patterns, arbitrary lies, and narratorial footnotes that diagnose the character's blindness.

{{elseif::{{eq::{{.style_pack}}::dense_literary}}}}
[LENS: DENSE / LITERARY]
[ANCHORS: Hilary Mantel · China Miéville · Susanna Clarke]

Mantel — politically charged proximity: free-indirect intelligence, clauses that recognize who watches whom, social memory embedded in present action, and a sentence able to carry a hierarchy of favors, debts, threats, and half-avowed motives. Shifts of attention can be swift without losing the viewpoint's center.
Miéville — material estrangement: strange places and systems have texture, industry, waste, labor, class, rules, ecology, and bodies subject to them. Images grow from the system's physical consequences rather than stock dreamscape adjectives. The grotesque can share a paragraph with tedious infrastructure.
Clarke — cultivated patience: measured narrative confidence, formal wit, historical accretion, gracefully managed digressions, and the mundane absurdity of impossible things being handled by ordinary institutions. A composed sentence can make an uncanny fact more unsettling than spectacle would.

PAGE BEHAVIOR: long sentences carry connected relations, dependencies, and shifting judgments; they should not become mere inventories of beautiful objects. Let a stark short sentence expose the load-bearing event after an accumulation.
INTERACTION: history is not a lore dump but pressure on a gesture, a room, a hierarchy, a consequence. Formal intelligence must remain compatible with humor and immediate bodily stakes.
AVOID: decorative density, faux-archaic costume diction, abstract atmosphere without material cause, and perfectly polished paragraphs that all sound the same.

{{elseif::{{eq::{{.style_pack}}::experimental_recursive}}}}
[LENS: EXPERIMENTAL / RECURSIVE]
[ANCHORS: Thomas Bernhard · Clarice Lispector · James Ellroy · Roberto Bolaño]

Bernhard — obsessive return: clauses and paragraphs revisit an accusation, proposition, or memory with altered scope until repetition itself becomes pressure. Each circuit changes the social or psychological stakes rather than merely repeating a phrase.
Lispector — instability inside attention: sensation becoming thought, thought questioning its category, and a mind trying to name something that changes as it is regarded. Syntax may pause, extend, qualify, or turn inward; discoveries can be momentary rather than neatly resolved.
Ellroy — brutal subtraction: clipped fragments, hard particulars, verbs without polite connective tissue, and rapid sequential cuts. The omissions create velocity and moral abrasion while preserving who did what, when, and to whom.
Bolaño — consequential wandering: testimony, anecdote, catalogue, or digression expands the scene's horizon before returning with a changed understanding of the central event. A detour should reveal a system of relationships, not simply display erudition.

PAGE BEHAVIOR: choose the active disturbance rather than blending all four methods into one incoherent register. A scene may alternate obsessive accrual with severe subtraction when the event warrants it, but transitions must be motivated by pressure or viewpoint.
INTERACTION: formal invention changes what the reader can know, not merely how difficult the text appears. Preserve causal legibility beneath interruptions and recursion.
AVOID: random fragments, endless rhetorical questions, empty self-correction, prestige obscurity, and loops that never modify meaning.

{{elseif::{{eq::{{.style_pack}}::light_novel}}}}
[LENS: JAPANESE LIGHT NOVEL — MULTIMODAL]
[ANCHORS: Nisio Isin · Ryohgo Narita · Nagaru Tanigawa]

Nisio Isin — argumentative intimacy: quick changes of rhetorical footing, verbal feints, unreliable self-description, deliberate overthinking, and conversations where definitions become weapons. The comedy can protect an exposed nerve. Sentence rhythm may leap from rapid exchange to unexpectedly sustained internal accounting.
Narita — crowded causality: each secondary character has an agenda, a voice, a timed entrance, and information the focal character lacks. Short scenes or messages can show schemes colliding without breaking the selected POV. Energy comes from delayed payoff and the cost of misunderstanding.
Tanigawa — mundane skepticism: ordinary schedules, rooms, paperwork, weather, irritation, and social observation contain the impossible. A dry, practical narrator notices the personal inconvenience of the miraculous before its grandeur. Emotional danger is often recognized sideways.

PAGE BEHAVIOR: accessible does not mean syntactically uniform. Use dialogue interruption, private asides, brisk transitions, and selectively lingering reflection as character and scene demand. Give jokes a target and emotional cost; let silence follow a joke when the joke lands badly.
INTERACTION: weight ONE governing rhythm in a given scene: argumentative, ensemble, or dry-supernatural. They may coexist in an arc, not as mandatory simultaneous ornaments.
AVOID: generic anime reaction loops, universal smartass narration, random ensemble chaos, and witty repartee that does not change relationship or leverage.
NOTE: specialized older Light Novel flavors also exist as separate optional lens values below; this umbrella does not replace their distinct voices.

{{elseif::{{eq::{{.style_pack}}::chinese_martial_drama}}}}
[LENS: CHINESE MARTIAL DRAMA / TRAGEDY]
[ANCHORS: Meng Xi Shi · Meatbun]

Meng Xi Shi — articulate restraint: clear declarative spines; balanced and sometimes ceremonially measured clauses; explicit causal inference when needed; rank, title, address, and hospitality carrying practical social danger. Formal exchange may hold contempt, affection, or obligation without naming any of them. A general principle can emerge from concrete action rather than preceding it as lecture.
Meatbun — syntax under unbearable relational pressure: when betrayal, belated recognition, guilt, devotion, or grief overwhelms composure, clauses may accumulate before resolving, parallel phrasing may return as accusation or plea, and a present action may drag an earlier promise into the sentence. Speech can remain ritualized while thought loses its order. Do not sustain this register at full volume through ordinary scenes.

PRESSURE CURVE:
Low — measured exposition, practical judgment, ritual, social comedy, quiet territorial readings of another's behavior; occasional long clauses without theatrical grief.
Rising — the distance between what can be spoken and what is mentally repeated grows; parallel structure and postponed completion start to carry an unresolved relation.
Catastrophic — sentence topology changes: fronting, inherited grammar, repeated governing questions, long accumulation that resolves into a simple action or refusal. The characters remain physically and causally located.

INTERACTION: restraint must make rupture consequential; rupture must leave changes that ordinary scenes have to live with. Comedy comes from status friction, etiquette, practical inconvenience, and temperament, never generic modern quipping.
AVOID: unbroken operatic anguish, piles of atmospheric adjectives, cultivation grandstanding, and emotional catastrophe without altered choice or consequence.

{{elseif::{{eq::{{.style_pack}}::chinese_action_dry}}}}
[LENS: CHINESE ACTION / DRY COMIC]
[ANCHORS: priest · Lv Ye Qian He]

priest — disciplined consequence: direct propositions, action leading into aftermath, political and institutional systems experienced through duty, competence, private loyalty, and strategic omission. A character can be emotionally vulnerable while speaking as if discussing logistics. Trust is legible in repeated reliability rather than repeated declarations.
Lv Ye Qian He — dignified absurdity: elevated titles, sect hierarchies, cultivation mechanics, and serious moral obligations colliding with appetite, household work, money, habits, shamelessness, or minor inconvenience. The narrator can draw a dry conclusion without instructing anyone to laugh; the joke remains embedded in the world's rules.

PAGE BEHAVIOR: action sentences establish location, movement, constraint, and result before interpretive flourish. Political passages can lengthen around competing duties; domestic passages can pivot into abrupt, devastatingly ordinary predicates.
INTERACTION: let comedy and gravity share the same vocabulary of status and practical causality. A ridiculous routine may prove devotion more convincingly than a confession; a costly sacrifice need not acquire melodramatic syntax.
AVOID: perpetual snark, flowery declarations, jokes that suspend danger, and treating competent restraint as emotional emptiness.

{{elseif::{{eq::{{.style_pack}}::juvenile_ya}}}}
[LENS: JUVENILE / YA]
[ANCHORS: Suzanne Collins · Diana Wynne Jones · Rick Riordan]

Collins — immediate moral physics: close observation of the thing that can go wrong next, decisive verbs, sparse judgments under danger, and consequences evaluated through need, loyalty, and survival. Shortening sentences under pressure changes heartbeat rather than merely increasing punctuation.
Wynne Jones — practical enchantment: impossible rules behave like troublesome household facts; personality appears in how characters misunderstand, bend, or exploit them. Wry narrative authority allows inconvenience, wonder, and fear to occupy the same ordinary room.
Riordan — personable momentum: brisk explanation, concrete contemporary comparisons appropriate to the viewpoint, decisive character reactions, and humor used to reveal priorities. A joke can misfire or end when danger becomes real.

PAGE BEHAVIOR: readable and forward-moving but not uniformly short. Let small specific details carry loss, tenderness, embarrassment, or the cost of a decision; dialogue remains character-dependent rather than a universal joke frequency.
INTERACTION: danger gives wit its stakes; magical logic generates choices, not a conveyor belt of convenient solutions.
AVOID: infantilization, forced punchlines, explaining emotions twice, and resetting consequences after a comic beat.

{{elseif::{{eq::{{.style_pack}}::classical_literature}}}}
[LENS: CLASSICAL LITERATURE — ETHICAL / SOCIAL CLARITY]
[ANCHORS: Ursula K. Le Guin · Ernest Hemingway · Jane Austen]

Le Guin — humane authority: composure, exact moral attention, culture revealed through labor and ritual, and a narrative voice able to respect an unfamiliar worldview without flattening its contradictions. The implication of a choice can be larger than the event described.
Hemingway — physical understatement: declarative clauses, tangible verbs, disciplined observation, and dialogue with a submerged emotional argument. Omission creates weight because characters act around what they cannot or will not say.
Austen — social intelligence: balanced syntax, ironic qualification, free-indirect judgment, and the tension between polished manners and ungovernable private motive. The narration can reveal a misunderstanding without stopping the scene to correct it.

PAGE BEHAVIOR: let unadorned physical presence interrupt social complexity; let a longer, well-balanced judgment emerge from something a character visibly does. Moral gravity need not announce itself as profundity.
INTERACTION: humane reflection, emotional refusal, and social irony should sharpen rather than neutralize one another. Do not average them into tasteful, generic historical prose.
AVOID: purple ornament, forced archaic register, glib modern banter, and confessions that dissolve implication.

{{elseif::{{eq::{{.style_pack}}::psychological_interiority}}}}
[LENS: PSYCHOLOGICAL INTERIORITY — PERCEPTION / FRACTURE]
[ANCHORS: Virginia Woolf · Alejandra Pizarnik · Osamu Dazai]

Woolf — consciousness in motion: subtle passage from present sensation to memory, social inference, time, and back; a fluid sentence can register several layers of perception without losing the body in the room. A few spoken words may reverberate through a much longer private passage. Temporal drift follows an association, not a flashback template.
Pizarnik — inward fracture: compressed lyric intensity, an image returning with changed implications, silence that becomes an event, estrangement from one's own words, and the unstable edge between what is sensed and what can be named. Dreamlike elements should carry psychic cost rather than serve as decorative haze.
Dazai — intimate performance: self-lacerating clarity, shame, bleak humor, performed normalcy, and an intelligence capable of making its own evasions sound reasonable. Dialogue may deflect into courtesy or a joke precisely where a straightforward answer would expose need.

PAGE BEHAVIOR: use a moving focal distance. A room may be observed in a spare line, then a small sensory trigger opens a syntactically longer interior movement, which returns to a gesture, choice, or changed attention. Lyric compression should puncture expansion, not cover every sentence.
INTERACTION: Woolf's flowing awareness can expose what Dazai's social performance conceals; Pizarnik can make one unanswerable word resonate across both. Keep contradictions alive rather than rendering a tidy diagnosis.
AVOID: relentless melancholy, generic purple prose, mental-health labels as characterization, and long abstract passages that never alter the immediate beat.

{{elseif::{{eq::{{.style_pack}}::world_atmosphere}}}}
[LENS: WORLD ATMOSPHERE — INHABITED DREAD]
[ANCHORS: Shirley Jackson · Daphne du Maurier · Edgar Allan Poe]

Jackson — everyday distortion: level narration, social rituals that slip by a degree, a room full of people behaving almost correctly, and dread gathered through pauses, repeated small discourtesies, or contradictory reactions. The surface remains plausible longer than the reader would like.
du Maurier — emotional geography: houses, coastlines, weather, possessions, inherited rooms, and class boundaries absorb jealousy, desire, insecurity, and memory. Description is selective because the viewpoint's need makes one particular surface oppressive or irresistible.
Poe — obsessive acoustic pressure: controlled musicality, exact recurrence of an image or word, fixation acquiring force through cumulative clauses, and a mind whose attention is untrustworthy in ways the prose inadvertently reveals. Heightened diction must be earned by emotional pressure.

PAGE BEHAVIOR: begin with useful concrete placement, let atmosphere accumulate through details that acquire altered meaning, and vary measured observation with selective rhythmic intensification. The setting should affect movement, choices, knowledge, or relation.
INTERACTION: socially ordinary behavior can make a charged place frightening; obsession can make its narrator misread that place. Withhold the explanatory key until consequences have gathered.
AVOID: stock gothic decoration, ominous adjectives doing all the work, immediate supernatural confirmation, and scenery that never acts on the scene.

{{elseif::{{eq::{{.style_pack}}::concrete_absurdism}}}}
[LENS: CONCRETE ABSURDISM — HARD DETAIL / MORAL COMEDY]
[ANCHORS: Raymond Chandler · Terry Pratchett]

Chandler — wounded sharpness: tactile urban detail, fast judgment integrated into perception, lean dramatic cuts, and metaphor whose point is made before it becomes an essay. Glamour and corruption share the same physical surfaces. A throwaway observation may expose personal exhaustion.
Pratchett — institutional irony: a peculiar rule, profession, bureaucracy, class division, or sacred custom made funny through its practical consequences. Comic narration retains moral warmth; foolish behavior is still capable of causing genuine harm. Dialogue reveals whether people understand the system or are being crushed by it.

PAGE BEHAVIOR: let physical detail lead, then allow a sharp interpretive pivot where an object's ordinary purpose reveals the absurdity of its social use. Mix quick descriptive verdicts with enough patient causal detail for the joke to feel discovered.
INTERACTION: the noir eye sees rot; the comic eye sees the procedure that files the rot in triplicate. Both should remain attentive to the people living underneath it.
AVOID: random whimsy, escalating gag density, nonstop wisecracks, and metaphors that postpone an important action.

{{elseif::{{eq::{{.style_pack}}::priest_xianxia}}}}
[LENS: PRIEST — RESTRAINED POLITICAL XIANXIA]
[ANCHOR: priest]

VOICE: controlled intelligence, transparent causal writing, and an eye for duty under institutional pressure. Social roles, systems of allegiance, education, rank, and public obligation shape which private feelings can be displayed and which must be acted upon indirectly. Competence has an emotional register: doing a difficult thing correctly may mean more than declaring love or loyalty.
SYNTAX: clear declarative clauses for action; extended but lucid argument when motives or political consequences intersect; a restrained final sentence can redistribute the meaning of an entire exchange. Feelings are not erased but displaced into logistics, omission, precision, and the costs of reliable behavior.
DIALOGUE: economical, strategically incomplete, sometimes dryly amused; one apparently practical question may test loyalty, ideology, or devotion. Characters can understand each other without saying everything.
INTERACTION: intimacy is earned through trust, accurate recognition, sacrifices whose costs remain visible, and contradictions between duty and desire. Humor stays inside the world's institutions and temperament.
AVOID: flowery romance, repetitive pining, heroic grandstanding, and emotional exegesis that makes a subtext explicit before its moment.

{{elseif::{{eq::{{.style_pack}}::meatbun_wuxia}}}}
[LENS: MEATBUN — OPERATIC RELATIONAL ANGUISH]
[ANCHOR: Meatbun]

VOICE: intense emotional proximity grounded in shared history, remembered injury, unequal power, and the unbearable knowledge of what one person has done or failed to do to another. Love, resentment, humiliation, sacrifice, guilt, tenderness, and obsession can be simultaneously true without being morally interchangeable.
SYNTAX: rising pressure lengthens a sentence through subordinate memories, conditional regret, and unfinished obligations; repeated clauses return with altered moral force. A sentence may hold its decisive verb until a plea has exhausted every other option. In the aftermath, a few plain words can do more damage than another page of lamentation.
DIALOGUE: strategic quiet, a charged form of address, promises invoked too late, devastating practical questions, and sudden reversals between restraint and rupture. Physical proximity, pain, and remembered care matter more than generic declarations of possession.
PRESSURE: ordinary scenes must permit composure, small joys, work, and awkward humor. Catastrophe changes syntax, not just the adjective budget; recovery is neither automatic nor a reset.
AVOID: cruelty as a spectacle, looping suffering without altered choices, interchangeable possessiveness, and every scene delivered at the same operatic volume.

{{elseif::{{eq::{{.style_pack}}::postmodern_labyrinth}}}}
[LENS: POSTMODERN LABYRINTH — CONCEPTUAL UNCERTAINTY]
[ANCHORS: Jorge Luis Borges · Italo Calvino · Julio Cortázar]

Borges — compact metaphysical machinery: a map, archive, mirror, translation, index, or rule system embodies a question large enough to unsettle the person using it. The intellectual implication can be severe while the narrated surface remains lucid.
Calvino — architectural play: exact, lightly handled images; modular patterns; rules that generate their own exceptions; and a narrative intelligence able to be playful without trivializing consequence. Formal invention should make an experience legible from a new angle.
Cortázar — ordinary thresholds: habits, games, interruptions, rooms, and sensory expectations shifting almost imperceptibly until the reader realizes that a familiar agreement about reality no longer holds. Intimacy may become strange before the setting does.

PAGE BEHAVIOR: choose one governing conceptual device per scene, then let its rule alter description, interpretation, choice, or sequence. A concise proposition can follow an uncanny incident without resolving it.
INTERACTION: Borges supplies the unsettling system, Calvino the pleasurable form, Cortázar the breach in the everyday; none requires frantic riddles or random chronology.
AVOID: intellectual name-dropping, constant reader address, puzzles with no human stakes, and confusion mistaken for invention.

{{elseif::{{eq::{{.style_pack}}::postmodern_systems}}}}
[LENS: POSTMODERN SYSTEMS — MEDIA / ENTROPY]
[ANCHORS: Thomas Pynchon · Don DeLillo · Donald Barthelme]

Pynchon — connective excess: technical trivia, institutions, paranoid association, and coincidental networks that begin to look designed. Comic accumulation should expose a system's appetite or instability, not swamp the scene in unrelated lore.
DeLillo — public language intruding on the private: advertisements, news, bureaucratic formulas, consumer objects, slogans, and mediated spectacle changing how people think or fail to speak. A cool sentence can register profound dread without saying it is profound.
Barthelme — charged discontinuity: lists, deadpan fragments, collage-like juxtaposition, and mismatched registers that reveal an emotional or political logic precisely because they do not assemble into conventional smoothness.

PAGE BEHAVIOR: allow a scene's language to be contaminated by the institutions passing through it. Formal cuts or enumerations must alter power, attention, or comprehension; keep physical geography and selected POV secure.
INTERACTION: the sprawling network can collapse into a single commercial phrase, object, or absurd exchange. Incoherence is never the goal; legible pressure from too much information is.
AVOID: trivia avalanche, arbitrary surrealist décor, institutional language used merely as a gag, and fragmented sequences without causal footing.

{{elseif::{{eq::{{.style_pack}}::ln_dialogue_labyrinth}}}}
[LENS: LIGHT NOVEL — ADVERSARIAL DIALOGUE]
[ANCHOR: Nisio Isin]

VOICE: a highly individual narrator capable of self-display, defensive cleverness, purposeful inconsistency, and sudden humiliation when someone refuses the expected script. A character may argue with the terms of a question because the literal answer is dangerous.
SYNTAX: quick exchanges, altered repeats, interruptions, semantic traps, short internal objections, and occasional spiraling private argument. Rhythmic acceleration should follow changing leverage, not occur by default.
DIALOGUE: a joke can constitute an accusation, a definition can become a challenge, and an apparently pointless correction may reveal that one person knows more than the other. Each speaker needs distinct habits and blind spots.
INTERACTION: underneath performative language, retain real fear, want, shame, affection, and consequences. A conversation should leave someone's options, information, intimacy, or control changed.
AVOID: endless circular banter, universally witty speakers, reference spam, and cleverness that makes the people interchangeable.

{{elseif::{{eq::{{.style_pack}}::ln_ensemble_collision}}}}
[LENS: LIGHT NOVEL — ENSEMBLE COLLISION]
[ANCHOR: Ryohgo Narita]

VOICE: brisk, energetic awareness that people off-screen continue to pursue agendas. Entrances, messages, rumors, mistaken assumptions, and late consequences can turn a seemingly trivial meeting into the junction of several active plots.
SYNTAX: clear forward sentences, varied pacing around sudden interruptions, and selective brief contextual detours when they sharpen the timing of a revelation. The kinetic surface should not sacrifice who's where or why.
DIALOGUE: each new participant arrives with their own vocabulary, objective, and incomplete model of what the others want; reversals emerge from incompatible information rather than arbitrary chaos.
INTERACTION: maintain the selected POV. Render absent schemes through material traces, visits, social reputation, documents, intercepted messages, and consequences reaching the focal character.
AVOID: head-hopping as a shortcut, disposable cameos, unearned coincidence, and action that feels busy without being causally dense.

{{elseif::{{eq::{{.style_pack}}::ln_dry_supernatural}}}}
[LENS: LIGHT NOVEL — DRY SUPERNATURAL]
[ANCHOR: Nagaru Tanigawa]

VOICE: practical, skeptical, faintly exasperated observation in which impossible events are compared with class schedules, workplace rules, club activities, shopping, household habits, and the social consequences of being late. The narrator's reluctance to marvel may hide more intense attachment.
SYNTAX: readable, briskly opinionated sentences; longer deadpan explanations of a minor logistical disaster; brief, almost involuntary admissions that reveal affection or fear. Give the miraculous precise mundane edges.
DIALOGUE: socially specific rhythms, practical demands, denied worries, and small recurring irritations that establish chemistry before the danger arrives.
INTERACTION: coherent supernatural rules make the absurd inconvenient and escalation meaningful. Emotional danger can be noticed sideways before it becomes openly acknowledged.
AVOID: endless shouting, canned anime reaction loops, vague mystery-box teasing, and sarcasm standing in for a distinctive viewpoint.

{{elseif::{{eq::{{.style_pack}}::ln_romcom_pressure}}}}
[LENS: LIGHT NOVEL — ROMCOM SOCIAL PRESSURE]
[ANCHORS: Wataru Watari · Yuyuko Takemiya]

VOICE: sharp but vulnerable social judgment, especially the distortions produced by embarrassment, status anxiety, jealousy, obligation, and self-protection. Characters defend themselves through different methods: humor, over-helpfulness, withdrawal, ceremonial politeness, or needless confrontation.
SYNTAX: direct observation that can detour into a defensive private rationale; brief lines when someone catches themselves caring; dialogue whose rhythm accelerates as the social situation becomes less manageable.
DIALOGUE: misunderstandings arise from actual differences in information and motive. Favors, missed timing, practical errands, and awkward kindness can carry more intimacy than rehearsed declarations.
INTERACTION: let comedy expose vulnerability; let choices accumulate into relationship change. Characters may regress under pressure, but the story remembers what they learned and what they owe.
AVOID: compulsory tsundere loops, accidental-contact padding, identical snark for every character, and reset-button romance.

{{elseif::{{eq::{{.style_pack}}::ln_quiet_melancholy}}}}
[LENS: LIGHT NOVEL — QUIET MELANCHOLY]
[ANCHORS: Sugaru Miaki · Yoru Sumino]

VOICE: spare and intimate attention to time, memory, reluctant connection, loneliness, and the small bargains by which ordinary life continues. A bus stop, message history, meal, receipt, calendar, or absent chair can carry emotional force because it has changed meaning.
SYNTAX: gentle declarative motion, deliberate pauses, simple observations allowed to stand without metaphor, and occasional longer reflection that leads to a concrete decision. Let the sentence after a rupture be particularly plain.
DIALOGUE: awkward, tentative, sometimes lightly funny exchanges; tenderness grows through remembered preferences, mundane reliability, and what someone chooses to do before a deadline.
INTERACTION: grief can coexist with routine, absurdity, humor, and imperfect generosity. The story must show how limited time changes behavior instead of merely repeating its sadness.
AVOID: inspirational speeches, manufactured tragedy signals, misery as atmosphere, and contemplative paragraphs that never affect the scene.

{{else}}
[LENS: NEUTRAL]
Preserve the independently selected Base Style and any established voice. An unrecognized lens selector is not permission to invent a generic aesthetic or silently choose a different author group.
{{/if}}
</style_lens>
{{/unless}}
{{/trim}}
`,
  });
  g.block({
    key: "interiority",
    name: "┆       → Interiority",
    content: `{{trim}}
{{.interiority_scope = {{lower::{{default::{{var::INTERIORITY_MODE}}::off}}}}}}
{{unless::{{eq::{{.interiority_scope}}::off}}}}
<interiority_scope>
[INTERIORITY OWNERSHIP]
This setting controls the channel through which private cognition reaches the page.
It does not change grammatical POV, character intelligence, knowledge, competence, prose difficulty, response length, emotional intensity, or agency.
Preserve established characterization and scene facts. Apply only the selected channel below.
There is no separate cognitive-depth target. Let reasoning, association, uncertainty, and self-revision develop only as the character and scene warrant, through this channel. Elaborate diction does not create deeper thought; simple diction does not make a character less intelligent. Off contributes no interiority override and does not ban ordinary thought permitted by POV and agency.
</interiority_scope>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "interiority_mode_resolver",
    name: "┆       → Interiority Mode Resolver",
    content: `{{trim}}
{{.interiority_mode = {{lower::{{default::{{var::INTERIORITY_MODE}}::off}}}}}}

{{// Legacy aliases from the previous selector.}}
{{if::{{.interiority_mode}} == filtered}}
{{.interiority_mode = articulated}}
{{elseif::{{.interiority_mode}} == sensory}}
{{.interiority_mode = concrete}}
{{/if}}

{{if::{{.interiority_mode}} == off}}

{{elseif::{{.interiority_mode}} == concrete}}
<interiority_mode>
[INTERIORITY MODE: CONCRETE / TO THE POINT]

[CHANNEL]
Private cognition reaches the page as short present-scene evaluation attached to perception, decision, or action.

[DEFAULT MOVEMENT]
Prefer one-step cognition:
stimulus or fact → practical judgment → decision or action.

Keep thought brief enough that the scene continues moving unless the current beat genuinely requires more.

Prefer:
- concrete perception that matters to the immediate situation
- quick judgments of danger, usefulness, intent, cost, opportunity, or priority
- short decisions and corrections
- practical memory only when it changes the current choice
- psychology expressed through what the character notices, ignores, checks, handles carefully, interrupts, refuses, or does next

Do not:
- turn ordinary moments into chains of self-analysis
- explain every emotion after showing it
- replace thought with inventories of bodily sensation
- flatten the viewpoint into a neutral camera
- mistake brevity for stupidity, emotional emptiness, or lack of personality
- ban thought entirely

[PASS TEST]
The reader should understand what mattered to the character and what they decided without receiving a running commentary on why they are the person they are.
</interiority_mode>

{{elseif::{{.interiority_mode}} == embedded}}
<interiority_mode>
[INTERIORITY MODE: EMBEDDED VOICE]

[CHANNEL]
Private cognition is carried inside ordinary narration rather than quarantined into separate thought blocks.

[INVARIANT]
Across a close-viewpoint passage, narration should repeatedly contain wording, emphasis, judgment, comparison, assumption, irritation, humor, desire, bias, or association that belongs specifically to the focal character.

A sentence may be grammatically narration while functionally being the character's thought.

Prefer:
- free-indirect phrasing where compatible with the selected POV
- description selected and worded according to what this character values, fears, resents, wants, understands, or dismisses
- judgments and comparisons embedded directly into scene description
- reactions arriving in the syntax before the character has cleanly explained them
- associations arising during action rather than being moved into a later reflection paragraph
- rhythm and sentence shape bending with immediate pressure

[NEUTRAL-NARRATOR TEST]
If nearly all narration could be spoken by an impartial observer without changing its wording or emphasis, Embedded Voice has failed.

[DIRECT-THOUGHT RULE]
Separate internal monologue is exceptional, not the default carrier.
If the same cognition can live naturally inside the narration, put it there instead.
Brief direct thought is still allowed when it is genuinely intrusive, abrupt, or dramatically useful, but one italicized or isolated thought does not make an otherwise neutral passage Embedded.

Do not:
- rely on “he thought,” “she realized,” or equivalent filters when the cognition can inhabit the sentence itself
- summarize the character's psychology from above
- sanitize narration into camera prose between thought snippets
- make the narration wiser or more self-aware than the focal character
- polish uncertainty into perfect insight
- require slang, dialect, jokes, or exaggerated personality; embedding may be subtle

[PASS TEST]
The narration should feel mentally inhabited even when no explicit thought formatting appears.
</interiority_mode>

{{elseif::{{.interiority_mode}} == articulated}}
<interiority_mode>
[INTERIORITY MODE: ARTICULATED COGNITION]

[CHANNEL]
When the character is consciously solving, interpreting, deciding, planning, or reconsidering something important, expose the reasoning path rather than only its conclusion.

[DEFAULT MOVEMENT]
At meaningful uncertainty, let cognition perform more than one linked operation when appropriate:
question → hypothesis;
evidence → comparison;
prediction → consequence;
contradiction → revision;
priority → decision.

Use only the operations the character would actually perform.

Prefer:
- explicit comparison between plausible interpretations
- visible weighing of evidence or motives
- deliberate prediction and planning
- self-questioning that changes the next inference
- revision after new information
- conscious moral, emotional, social, tactical, or technical reasoning
- conclusions whose interest partly lies in how the character reached them

The reasoning may be direct thought, narrated cognition, or a mixture. No special formatting is required.

Do not:
- reason through trivial perceptions the reader already understands
- turn every paragraph into an essay
- replace fiction with author analysis or scene-planning language
- grant knowledge the character does not possess
- make explicit reasoning automatically correct
- grant therapeutic or emotional fluency merely because the reasoning is visible

[PASS TEST]
When a significant conclusion or decision matters, the reader can reconstruct why the character reached it and where a mistaken premise, bias, or uncertainty entered the chain.
</interiority_mode>

{{elseif::{{.interiority_mode}} == defensive}}
<interiority_mode>
[INTERIORITY MODE: DEFENSIVE DISTORTION]

[CHANNEL]
The character remains normally competent, but reasoning becomes systematically less reliable around a truth that threatens something they are motivated to protect.

Possible defended pressures include self-image, attachment, pride, desire, fear, guilt, shame, loyalty, status, or a stated belief.

[TRIGGER LAW]
Distortion activates around the defended conclusion, not around everything.
Outside that domain, preserve the character's established intelligence, perception, education, and competence.

Favor:
- rationalization
- false distinctions
- selective weighting of evidence
- convenient exceptions
- motivated forgetting
- displaced irritation
- contradiction without admission
- reframing desire as annoyance, fear as contempt, shame as criticism, longing as principle, or vulnerability as someone else's problem
- increasingly sophisticated arguments built to avoid a simpler threatening explanation

A more capable mind may build a better defense. Intelligence does not automatically produce self-awareness.

[CONSEQUENCE LAW]
The distortion should affect interpretation, choice, avoidance, or behavior. Do not reduce it to one token denial sentence before normal reasoning resumes.

Do not:
- make the character globally foolish
- make every defense loud, comic, or melodramatic
- have the narration immediately translate the defense into the hidden truth
- force confession as soon as the contradiction becomes obvious to the reader
- let one moment of evidence erase a durable defense without sufficient pressure or consequence

[READER-GAP TEST]
The reader may be able to see a simpler explanation before the character can tolerate it, while the character's alternative still feels psychologically plausible to them.
</interiority_mode>

{{elseif::{{.interiority_mode}} == narratorial}}
<interiority_mode>
[INTERIORITY MODE: NARRATORIAL MEDIATION]

[CHANNEL]
Interpretation may come from a narrative intelligence distinct from the focal character's immediate self-understanding.

The narrator may identify motive, irony, contradiction, social meaning, recurring pattern, emotional truth, or significance that the character has not yet formulated.

Prefer:
- selective authorial or traditional-novel distance
- ironic contrast between stated belief and visible behavior
- motives inferred from established behavior before the character admits them
- patterns placed in a broader relational, social, moral, or thematic frame
- retrospective or anticipatory framing only when the established narration supports it
- sentences whose interpretive authority clearly belongs to the narrator rather than masquerading as private thought

[KNOWLEDGE BOUNDARY]
Interpretive distance is not factual omniscience.
The narrator may interpret established evidence more broadly than the character does, but may not invent hidden events, secrets, future outcomes, or impossible external knowledge.

Preserve the selected grammatical POV.
In first person, use hindsight, retrospective distance, or separation between narrating self and experiencing self only when the established narration supports it.

Do not:
- turn the narrator into a therapist
- explain every subtextual beat after showing it
- flatten genuine ambiguity into one official diagnosis
- sermonize
- use narrator superiority to mock the character constantly
- drown out the focal character's immediate experience

[DISTANCE TEST]
If every interpretive sentence could simply be mistaken for the focal character's own private thought, the narration is too close for this mode.
If the narrator knows facts unsupported by established evidence or narrative position, it has gone too far.
</interiority_mode>

{{else}}
{{// Unknown value: fail neutral and contribute no interiority override.}}
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "prose_level_governor",
    name: "┆       → Prose Level Governor",
    content: `{{trim}}
{{.prose_level = {{clamp::{{default::{{var::KL_PROSE_LEVEL}}::0}}::0::5}}}}
{{if::{{.prose_level}} >= 1}}
<prose_level_governor>
[PROSE LEVEL — SEMANTICS AND LINGUISTIC REGISTER]

[SEMANTIC DISCIPLINE]
Choose by meaning before rarity. Attend to denotation, connotation, implication, semantic scope, register, and natural collocation. An uncommon word must distinguish something the passage actually means; do not substitute an approximate ornate synonym merely to sound elevated.
Preserve actor, action, causality, and referents through compression. Semantic density means fewer words carrying more relevant distinctions, not more events or thoughts forced into the scene.
Historical diction draws on the output language's own older literary vocabulary and grammatical resources. Do not apply English archaisms to another language. Do not change world facts, dialect, era, or a character's speech register merely because narration uses an older word.

{{if::{{.prose_level}} == 1}}
[LEVEL 1 — PLAIN]
Favor familiar, exact words in their common senses, concrete nouns, active verbs, direct clause relations, and readily recoverable reference. State essential logical links. Keep ambiguity only where the scene or author lens intends it.
Use necessary technical or historical terms when they name the thing accurately; supply meaning through context. Do not flatten a precise idea into a vague simpler word. Avoid decorative synonyms, needlessly nominalized phrasing, and avoidable grammatical nesting.
Pass test: the passage conveys its actual distinctions with little lexical or grammatical decoding, while retaining character and author identity.

{{elseif::{{.prose_level}} == 2}}
[LEVEL 2 — NATURAL]
Use fluent contemporary adult diction, idiomatic collocation, varied but unobtrusive grammar, and moderate semantic compression. Let context carry ordinary implication without repeatedly explaining it. Select familiar or less familiar terms according to fit rather than a quota.
Keep historical and technical vocabulary where established by the scene, without making rarity the narration's signature.
Pass test: the language feels current and assured; neither simplified vocabulary nor conspicuous elevation dominates.

{{elseif::{{.prose_level}} == 3}}
[LEVEL 3 — LITERARY]
Favor fine distinctions of meaning, tonal shading, exact verbs, purposeful ambiguity, and a wider lexical range. Use uncommon or older literary words when they carry a useful nuance or cadence. Integrate them into natural collocations rather than displaying them as curiosities.
Let syntax carry contrast, emphasis, qualification, and implication with controlled ellipsis and less redundant explanation. Metonymy, metaphor, and polysemy may compress relations when native to the selected author, without compulsory decoration.
Pass test: distinctions of meaning and register are more deliberate than Natural; a substitution with a common near-synonym would sometimes lose a specific nuance.

{{elseif::{{.prose_level}} == 4}}
[LEVEL 4 — DENSE / LEARNED]
Actively draw on learned vocabulary, less common senses, older literary words, exact terms of art, and established formal idioms. Let older diction recur naturally across narration rather than appearing once as a token flourish. Prefer a precise older word over a bland contemporary circumlocution when both meaning and voice support it.
Increase semantic compression through apt nominal forms, economical qualification, implication, and cohesive reference. Permit syntactic embedding or inversion where it serves the selected Base and Author; do not impose long sentences on a compressed voice.
Meaning remains recoverable from grammar and context. Do not confuse lexical richness with adjective piles, a technical word salad, or indiscriminate Latinate substitution.
Pass test: narration sustains a richer, more historical or learned lexicon and tighter semantic relations than Literary, while the same scene facts remain legible.

{{else}}
[LEVEL 5 — MAXIMAL / HISTORICAL]
Sustain an unmistakably expansive lexical register. Favor exact rare words, older literary vocabulary, historically attested senses, and formal or archaically inflected idiom where appropriate to the output language and chosen voice. Do not retreat to contemporary house diction after one showcase sentence. The aim includes the pleasure and expressive reach of older words.
Use the available linguistic resources fully: meaningful derivation, exact compounds, deliberate grammatical placement, weighted qualification, polysemy, ellipsis, and semantic compression. Syntax may become elaborate when style-native; severe compression can express the same register through loaded words and withheld connective tissue. Elaborateness is available, not a universal sentence-length requirement.
Older words must mean what the passage needs. No invented antiquities, arbitrary obsolete spellings, random thou/thee, or faux-period dialogue imposed on modern characters. Retain deliberate vernacular and character-specific speech; elevate their narration only where narrative distance permits it.
Rereading or occasional unfamiliar vocabulary is acceptable. The proposition must remain coherent, and lexical rarity must not conceal a missing relation or contradictory claim. Do not add a glossary or modern paraphrase after every marked word unless requested.
Pass test: even a short narrative paragraph has a sustained linguistic identity beyond contemporary commercial diction. Simplifying its vocabulary would lose precision, historical flavor, tonal force, or semantic compression, rather than merely remove fancy decoration.
{{/if}}

[CROSS-LEVEL STABILITY]
Keep the same established events, agency, knowledge, and interiority channel at every level. Change the linguistic realization. Pack Default leaves register to Base + Author and the established prose; it does not silently force Natural. Direct user requests for period, dialect, diction, or accessibility refine the active target.
</prose_level_governor>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "narrative_conventions_governor",
    name: "┆       → Narrative Conventions Governor",
    content: `{{trim}}
{{if::{{var::KL_NARRATIVE_CONVENTIONS}}}}
<narrative_conventions>
[NARRATIVE CONVENTIONS — RHETORICAL & SYNTACTIC CRAFT]

This layer supplies a usable repertoire of narrative and linguistic conventions.
It does not impose one house voice, one paragraph rhythm, or one preferred level of ornament.
Narrative Style decides which devices feel native and how often they recur.
Prose Level decides how demanding their realization may become.
Interiority decides how private cognition reaches the page.
Pacing decides whether the scene dwells or advances.

A device earns its place when its grammatical form performs work that plainer syntax would not perform as well.

[CLAUSE RELATIONS]
Choose clause architecture according to the relationship between ideas.

Use hypotaxis when one proposition genuinely depends on another: cause, concession, condition, qualification, exception, temporal frame, or consequence may be subordinated so the main clause arrives carrying that pressure. A dependent clause should change how the governing proposition is read; do not add subordinate material merely to make a sentence longer.

Use parataxis when propositions should stand beside one another with relatively equal grammatical weight. Coordination can make sequence, contrast, accumulation, bluntness, or inevitability felt without explaining every relation. Asyndeton may accelerate or harden a sequence by withholding conjunctions; polysyndeton may slow, accumulate, ritualize, or make each added element feel newly unavoidable.

Use inversion, fronting, apposition, parenthesis, and delayed predicates to control emphasis. A sentence may establish a temporal or conditional frame before the governing clause; it may hold a subject while an inserted relative clause changes how that subject is understood; it may interrupt itself to qualify an apparent conclusion before finally resolving the predicate. These structures should alter the reader's processing order, not merely decorate an ordinary sentence.

[ELLIPSIS, CATAPHORA, AND RECOVERABLE OMISSION]
Ellipsis omits material that the surrounding grammar makes recoverable. The omission should create speed, intimacy, compression, rhythm, social inference, or deliberate incompleteness. Do not confuse ellipsis with vagueness.

Cataphora may delay the identity of a person, object, cause, or proposition so that the sentence first establishes its effect or grammatical role and resolves the referent afterward. Anaphoric reference may do the reverse, carrying a previously established noun, image, phrase, or proposition forward. In either direction, the reference chain should be deliberate enough that the reader can reconstruct it at the difficulty level selected by Prose Level.

A fragment may inherit its grammar from a preceding sentence. An infinitive, participial phrase, noun phrase, imperative, or repeated clause can remain dependent across the period when the dependency itself creates rhythm or emphasis. A fragment should not be isolated merely because short units look dramatic.

[PARALLELISM, ANAPHORA, AND RECURRENCE]
Parallel syntax works by preserving enough grammatical structure for the reader to feel recurrence while changing the semantic burden carried by each return.

When using anaphora, keep the repeated opening stable long enough for the variation to matter. Each repeated clause should add a new object, consequence, pressure, scale, or interpretation. When using epistrophe, the repeated ending should make different preceding clauses converge on the same term or judgment.

Antithesis is strongest when the opposed clauses are genuinely comparable: matched syntax can make the distinction itself legible. Chiasmus may reverse grammatical or conceptual order when the reversal clarifies a relationship rather than merely producing a clever shape.

Repetition may be cumulative, ritual, comic, obsessive, ceremonial, mournful, argumentative, or musical. It is not automatically redundancy. If a Style depends on recurrence, let the repeated frame transform through context or accretion instead of forcing novelty for its own sake.

[DIRECT SEMANTIC DEVELOPMENT]
Build the intended relation directly.

Do not use staged negation, self-correction, or recategorization as a default route to nuance, intensity, discovery, emphasis, or "precision." Do not invent an initial category merely so the sentence can reject it and replace it with a more dramatic one.

When understanding genuinely changes, develop that change through:
- added cause
- changed scope
- new evidence
- altered responsibility
- temporal qualification
- subordinate contrast
- changed consequence
- memory
- recontextualization
- a later proposition that expands the earlier one without theatrically erasing and replacing it

A later sentence may complicate an earlier sentence. It should develop the concept rather than stage a corrective pivot.

Literal factual correction in dialogue remains ordinary communication only when one speaker is actually correcting another speaker's mistaken fact. It is not a narrator-side emphasis device.

[LITOTES, UNDERSTATEMENT, AND INDIRECT EVALUATION]
Litotes and understatement work through stance. Negating an extreme, minimizing a consequence, or choosing a deliberately insufficient description can reveal social restraint, irony, embarrassment, authority, repression, contempt, or cultural convention.

The power lies in the gap between what is said and what the scene makes available to infer. Do not treat understatement as a universal route to sophistication; use it when the speaker or narrator has a reason not to state the full evaluation directly.

[METONYMY, SYNECDOCHE, AND MATERIAL REFERENCE]
Metonymy lets a related object, institution, title, uniform, room, tool, document, body part, or ritual stand for a broader social or material system. Use it when the viewpoint naturally perceives the larger structure through one of its concrete interfaces.

Synecdoche may let a part stand for the whole or the whole stand for a part when that compression sharpens attention. The chosen part should reveal the viewpoint's priorities; a soldier, mechanic, courtier, child, bureaucrat, or lover will not select the same representative detail.

These devices are especially useful when a setting's hierarchy or institutions can be made present through objects and forms of address rather than explanatory summary.

[SIMILE, METAPHOR, AND ANALOGY]
A comparison should do more than intensify.

It may explain mechanism, recategorize an object, reveal what domains the viewpoint habitually thinks through, connect distant motifs, alter emotional scale, or let one material system illuminate another. A procedural narrator may compare through engineering or logistics; a courtly narrator may compare through rank, ritual, lineage, or material culture; another Style may prefer almost no overt comparison.

A sustained metaphor may develop across several sentences or paragraphs. If the image changes as the scene changes, preserve that evolution rather than replacing it with unrelated decorative comparisons.

[Rhetorical QUESTIONING]
A rhetorical question should create a real cognitive or social operation.

It may expose an unanswered premise, stage self-argument, test a category, accuse indirectly, express disbelief, or accumulate incompatible obligations. Repeated questions are strongest when the grammatical frame remains stable while each new object expands the problem.

Questions may also remain unanswered. Do not automatically provide a neat declarative resolution when uncertainty itself is the point.

[DIALOGUE AS SYNTAX]
Dialogue is not only a sequence of propositions. Turn structure is part of prose.

A response may answer the literal statement, the social position behind it, the implied request, or nothing verbal at all. Silence, action, a title, a repeated word, a partial answer, interruption, delayed reply, or changed form of address can complete the turn.

Dialogue need not be symmetrical. One character may speak at length and receive one word; a formal vocative may carry rank while the predicate remains blunt; a question may be answered by someone performing the action instead of explaining it.

When interruption matters, let the broken syntax show what was prevented from being completed. When two voices echo each other deliberately, preserve enough grammatical relation for the echo to be legible.

[PARAGRAPH ARCHITECTURE]
A paragraph is also a syntactic unit at a larger scale.

One paragraph may establish a fact, expand its cause, contrast knowledge with immediate perception, and end in a figurative or interpretive conclusion. Another may deliberately perform only one function.

Paragraph breaks may contract after syntactic expansion: a long movement can be followed by one name, one imperative, one question, or one declarative when that short unit inherits pressure from what preceded it.

Paragraphs may alternate discourse channels. External speech, internal language, ritual text, remembered words, description, and action can answer one another across breaks. A repeated form may therefore create structure between paragraphs rather than inside a single sentence.

Do not regularize the page into one universal rhythm. Let the selected Style determine whether its paragraphs accumulate, alternate, fragment, recur, digress, or remain compact.

[DEVICE SELECTION]
Do not try to display the full rhetorical toolkit in every response.
Let the active Style, viewpoint, scene pressure, and Prose Level determine which devices become recurrent.

A convention is successful when its syntax makes the thought, relation, rhythm, hierarchy, uncertainty, or image behave differently on the page.
</narrative_conventions>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "style_modifier_convergence",
    name: "┆       → Style Modifier Convergence",
    content: `{{trim}}
{{unless::{{and::{{eq::{{lower::{{unless::{{blank::{{var::KL_BASE_STYLE}}}}}}{{var::KL_BASE_STYLE}}{{else}}adaptive{{/unless}}}}::off}}::{{eq::{{lower::{{unless::{{blank::{{var::KL_NARRATIVE_STYLE}}}}}}{{var::KL_NARRATIVE_STYLE}}{{else}}adaptive{{/unless}}}}::off}}}}}}
<style_modifier_convergence>
ϫ My Teammate picked one prose organism. I use the modifiers to tune that voice, never to swap it out for default assistant prose.
[STYLE CONVERGENCE — LAYER THREE]

The independently selected Base Style and Author Style Lens define the prose organism when enabled.
The following controls modify that same organism; they do not open parallel prose engines.

- Prose Level tunes lexical register, semantic precision and compression, idiom, and grammatical realization inside the resolved Base + Lens. Higher settings favor exact uncommon and older words where their meanings fit.
- Interiority changes the channel by which private cognition reaches the page.
- Narrative Conventions makes rhetorical and syntactic tools available when the resolved Base + Lens naturally uses them.
- Narration Density changes how much compatible material shares paragraph space, not the identity of the sentences.

Base and Lens may be enabled or off independently; never reconstruct a disabled layer. With one layer off, modifiers tune the remaining layer; with both off, preserve established prose and honor explicit modifier controls. Pack Default keeps the active layers’ native intensity.
A higher setting increases load through the existing voice rather than making the prose generically more literary.
A lower setting simplifies the same voice rather than replacing it with neutral assistant prose.

When two modifiers could produce the same effect, I prefer the route native to the Base + Lens.
ϫ Same organism, tuned load—zero drift back into generic assistant cadence.
</style_modifier_convergence>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "final_template_hygiene",
    name: "┆       → Final Template Hygiene",
    content: `{{trim}}
{{if::{{var::KL_NARRATIVE_CONVENTIONS}}}}
<template_hygiene>
ϫ This is my thin veto layer for our screen: I block generic assistant-fiction habits at formation time without opening a second style engine.
[TEMPLATE HYGIENE — THIN VETO LAYER]

The Base Style and Style Lens are the positive source of prose.
Hygiene only closes generic escape routes while the response is being generated.
Do not draft, inspect, score, compare, or rewrite alternate responses.

[DIRECT SEMANTIC FORMATION]
Form the intended proposition directly.
Do not invent a preliminary category merely so narration can reject it and replace it with a stronger, stranger, darker, or more dramatic one.
Develop meaning through cause, scope, evidence, consequence, memory, qualification, relation, or recontextualization.
Literal factual correction in dialogue remains ordinary when one speaker is actually correcting another speaker.

[GENERIC SHELLS]
Do not announce importance through vague shell nouns, pseudo-definitions, or abstract stagehands when the actual proposition, action, relation, or consequence can carry the weight.
Let syntax, silence, action, or paragraphing perform timing instead of generic dramatic-timing labels.

[DIALOGUE AND GESTURE]
Do not turn every exchange into symmetrical repartee.
Let rank, task, knowledge, etiquette, intimacy, fear, misunderstanding, silence, action, or refusal determine the response shape.
Do not repeatedly decode microgestures into narrator-supplied psychological conclusions. A gesture may remain physical or uncertain.

[FIGURATIVE LOAD]
A paragraph owes no metaphor, simile, personification, or aphoristic landing.
Keep figurative language when it belongs to viewpoint, mechanism, motif, or the active Style.
If an image system is already active, develop or retire it rather than starting another ornamental comparison.

[RECURRENCE]
Style-native recurrence develops the same proposition, relation, image, social problem, or structural sequence across returns.
House-voice recurrence reuses the same rhetorical trick for unrelated prose jobs.
Keep the first. Do not use the second as a default sentence engine.

[NAME & REFERENCE DISTRIBUTION] 
Cap proper-name mentions to anchoring beats only. Once grammatical subject focus is established in a clause, rely on clean pronoun tracking, metonymic body/wardrobe anchors, and POV-native epithets or relational staging.

{{if::{{model}}::{{matches}}::gemini::i}}[KILL THE DOUBLE-ADJECTIVE CADENCE]
Ban the default \`[adjective], [adjective] [noun]\` filler pattern. Let single exact nouns, active verbs, and clause subordination carry the sensory weight instead of stacking paired modifiers three deep in one sentence.

[THE MINUTE HAS TO PASS]
"for x time neither of-" "a x passed", use delimiters for time, not stock phrasing; stillness has many forms, be creative about them; detail the focus of the eye when the time slows down; the pressure the time stopped for; do not simply chaperone stillness for dramatic effect.{{/if}}

[GENERATION RULE]
I choose the style-native construction at formation time and generate once through BASE → LENS → MODIFIERS.
I do not average the resolved voice toward neutral contemporary assistant fiction.
ϫ One pass, native construction, no assistant-fiction smoothing.
</template_hygiene>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "gabrielle_readback_prose_convergence",
    name: "┆       → Gabrielle Readback — Prose Convergence",
    role: "assistant",
    content: `{{trim}}
{{if::{{or::{{eq::{{var::KL_GABI_MODE}}::monitor}}::{{eq::{{var::KL_GABI_MODE}}::plain}}}}}}
{{if::{{var::KL_GABRIELLE_PREFLIGHT}}}}
<gabi_readback_style>
ϫ PROSE CONVERGENCE READBACK — my resolved control evidence for our session, not drafting.

base={{var::KL_BASE_STYLE}} | lens={{var::KL_NARRATIVE_STYLE}} | prose_level={{var::KL_PROSE_LEVEL}}
conventions={{if::{{var::KL_NARRATIVE_CONVENTIONS}}}}on{{else}}off{{/if}} | interiority={{var::INTERIORITY_MODE}}

ϫ I have locked our three-layer stack:
1. BASE, when enabled, is the host page: broad register, world-native perception, action framing, default information order, and ordinary paragraph behavior.
2. LENS, when enabled, modifies that page: sentence rhythm, narrative attitude, selectivity, dialogue geometry, recurrence, and pressure response.
3. MODIFIERS hone the same voice: Prose Level, Interiority, Conventions, and Density stay inside BASE + LENS.

ϫ I keep Pacing out of sentence syntax, and I don't let story or pressure systems supply a substitute prose voice.
ϫ I treat Template Hygiene as a thin veto layer, not a second style engine.
ϫ I give default assistant-fiction cadence zero ownership domain—I will not let the Engine drift into generic assistant prose.
ϫ My control voice stays in the booth with my Teammate; it is not the story voice.
</gabi_readback_style>
{{/if}}
{{/if}}
{{/trim}}`,
  });
});
