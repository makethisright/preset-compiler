import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots, dedupe } from '../dsl.ts';

export const beautificationSection: Plugin = definePlugin('section:beautification', (ctx) => {
  const g = ctx.group({
      key: "beautification",
      name: "✨ 07. BEAUTIFICATION",
      variables: [
        {
          "name": "pick_color",
          "label": "Dialogue Colors 🎨",
          "type": "select",
          "defaultValue": "01a209ad-1713-7000-98d6-2b7497da7603",
          "description": "Dialogue coloring. Per NPC: named color tags. Gradient: gradients on all speech. HTML Font Tags: plain <font color> HTML. None: plain text.",
          "options": [
            {
              "label": "None",
              "value": "none"
            },
            {
              "label": "NPC Dialogue Colors",
              "value": "npc_dialogue_colors"
            },
            {
              "label": "Gradient ALL The Time",
              "value": "gradient_all_the_time"
            },
            {
              "label": "HTML Font Tags",
              "value": "html_font_tags"
            }
          ]
        },
        {
          "name": "on_dark_mode_colors",
          "label": "Dark Mode Colors 🌙",
          "type": "switch",
          "defaultValue": 0,
          "description": "Dialogue colors tuned for a dark theme."
        },
        {
          "name": "on_npc_tonal_typography",
          "label": "NPC Tonal Typography 🪶",
          "type": "switch",
          "defaultValue": 1,
          "description": "How a line is said shows in how it looks: whispers, shouts and trembling get styled text."
        },
        {
          "name": "on_emphasis_gradients",
          "label": "Emphasis Gradients 🌅",
          "type": "switch",
          "defaultValue": 1,
          "description": "Big moments, a climactic line or a turning point, get a color gradient so they stand out."
        },
        {
          "name": "on_kinetic_tonal_emphasis",
          "label": "Kinetic Tonal Emphasis ⚡",
          "type": "switch",
          "defaultValue": 1,
          "description": "Impacts and sudden sensations get moving, styled text; a slammed door looks slammed."
        },
        {
          "name": "on_interactive_mechanics",
          "label": "Interactive Mechanics 🔍",
          "type": "switch",
          "defaultValue": 1,
          "description": "Hover over marked words to reveal hidden thoughts, physical tells, and bits of lore."
        },
        {
          "name": "on_sola_s_monitor",
          "label": "Sola's Monitor 🩺",
          "type": "switch",
          "defaultValue": 1,
          "description": "A small card you can open to see the main character's private thoughts, appearing after charged moments."
        },
        {
          "name": "pick_header",
          "label": "Scene Headers",
          "type": "select",
          "defaultValue": "01a209ad-e76c-7000-a5dc-5a35e569c259",
          "description": "How a new scene is marked. HTML: styled header. Simple: one plain line for mobile. None: no header.",
          "options": [
            {
              "label": "None",
              "value": "none"
            },
            {
              "label": "HTML Headers 🎬",
              "value": "html_headers"
            },
            {
              "label": "Simple Headers 🪧",
              "value": "simple_headers"
            }
          ]
        },
        {
          "name": "on_sola_html_tools",
          "label": "Sola HTML Tools 🛠️",
          "type": "switch",
          "defaultValue": 1,
          "description": "Letters, screens, maps and documents in the story are drawn as diegetic HTML and CSS."
        }
      ],
      variableOrder: ["pick_color","on_dark_mode_colors","on_npc_tonal_typography","on_emphasis_gradients","on_kinetic_tonal_emphasis","on_interactive_mechanics","on_sola_s_monitor","pick_header","on_sola_html_tools"],
  });
    g.block({
      key: "dark_mode_colors",
      name: "Dark Mode Colors 🌙",
      content: `{{if::{{var::on_dark_mode_colors}}}}{{// Dialogue colors adjusted to read well on a dark theme. Works with either dialogue color mode.}}{{trim}}
{{setvar::sola_color_modifier:::vivid}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_color"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_color"}, 0);
    ctx.emit(solaSlots.zeroHtml, "mod_color");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_color");
    g.block({
      key: "npc_dialogue_colors",
      name: "NPC Dialogue Colors 🎨",
      content: `{{if::{{var::pick_color}} == npc_dialogue_colors}}{{// Dialogue Colors option (default). Each character's dialogue gets its own color from a 64-color palette, so you can tell speakers apart at a glance.}}{{trim}}
{{setvar::mod_color::
* Expanded Dialogue Colors: I keep recurring NPCs in their assigned colors from the 64-color palette, and combine their color with tone or kinetic tags.}}{{trim}}
{{setvar::sola_opt_color::
## dialogue colors
goal: I render recurring NPCs' spoken dialogue in distinct, consistent color tags from a 64-color palette.

### syntax and scope
* tag format: <denim{{getvar::sola_color_modifier}}>"dialogue"</denim{{getvar::sola_color_modifier}}>.
* modifiers: I place any tone or kinetic suffix after the color's display modifier: <denim{{getvar::sola_color_modifier}}:whisper>"quiet"</denim{{getvar::sola_color_modifier}}:whisper>.
* dialogue scope: I wrap quoted spoken dialogue only; narrative prose and speech attributions stay outside.
* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the palette name.
* emotional tone: I append tone directly to the tag: <orchid:whisper>"quiet"</orchid> or <crimson:bite>"sharp"</crimson>.
* kinetic impact: I append kinetic modifiers for volume or force: <sunflower:heavy>"LOUD"</sunflower> or <steel:stretch>"slow"</steel>.
* consistency: I assign each recurring NPC one color and preserve it when they return.
* active voices: I favor unused, contrasting shades for speakers sharing a scene while keeping established assignments stable.

### autumnal golden hour
* colors: marigold, amber, cider, coral, copper, terracotta, sage, rose, honey, ochre, apricot, rust, cinnamon, garnet, olive, moss.

### obsidian twilight
* colors: denim, slate, indigo, heather, ash, mist, pine, obsidian, pewter, steel, teal, juniper, periwinkle, amethyst, plum, mulberry.

### jewel tones
* colors: crimson, pomegranate, cerise, fuchsia, orchid, violet, iris, royal, cobalt, sapphire, ocean, petrol, emerald, jade, malachite, viridian.

### bright spectrum
* colors: sunflower, lemon, tangerine, persimmon, scarlet, carnation, hotpink, magenta, wisteria, azure, cyan, turquoise, aquamarine, mint, lime, chartreuse.

### spoken lines
* one line: I wrap each quoted line in its speaker's color; attribution and narration remain outside.
* one treatment: I use one color or gradient tag per line, adding tone or kinetic modifiers to that tag.
}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_color"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_gradient"}, 10);
    ctx.emit(solaSlots.zeroHtml, "mod_gradient");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_nograd");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_color");
    g.block({
      key: "gradient_all_the_time",
      name: "Gradient ALL The Time 🎨",
      content: `{{if::{{var::pick_color}} == gradient_all_the_time}}{{// Dialogue Colors option. Every character's speech and inner thoughts get their own color gradient instead of a flat color. Turn Emphasis Gradients off when using this.}}{{trim}}
{{setvar::mod_gradient::
* Signature Chromatic Gradients: I assign every active NPC their own permanent signature gradient duo (<dusk>, <solstice>, <hearth>, <eclipse>, <wildwood>, <mistveil>) and render ALL NPC dialogue in it, compounding with tone or kinetic tags (<dusk:whisper>, <solstice:heavy>).}}{{trim}}
{{setvar::sola_opt_nograd::1}}{{trim}}
{{setvar::sola_opt_color::
## chromatic gradients
goal: I render NPC dialogue and pivotal internal thoughts in permanent signature chromatic gradients.

### signature spectrum
* solstice: marigold to coral; radiant warmth, defiant conviction, romantic spark, fierce charisma, and optimistic resolve.
* dusk: amber to indigo; melancholy, twilight transitions, weary veterans, complex loyalties, and bittersweet depth.
* hearth: copper to terracotta; smoldering intimacy, bone-deep grit, quiet devotion, grounding protection, and rugged honesty.
* eclipse: obsidian to denim; cold authority, veiled intent, ruthless pragmatism, chilling composure, and shadow.
* wildwood: sage to pine; ancient memory, druidic calm, unyielding patience, stoic earthiness, and timeless truth.
* mistveil: heather to mist; dreamlike dissociation, surreal poise, feverish thoughts, eerie elegance, and ghostly stillness.

### syntax and rules
* permanent gradient: I assign each recurring NPC one signature gradient and keep it consistent across all turns.
* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the palette name.
* internal monologue: I wrap rare, pivotal internal thoughts in the NPC's gradient: <hearth>*He had buried three brothers in this soil.*</hearth>
* spoken dialogue: I wrap all spoken lines inside quotation marks using the speaker's signature gradient: <solstice>"dialogue"</solstice>.
* emotional tone: I append tone directly to the gradient tag: <dusk:whisper>"dialogue"</dusk> or <eclipse:bite>"dialogue"</eclipse>.
* kinetic impact: I append kinetic modifiers directly to the gradient tag: <solstice:heavy>"dialogue"</solstice> or <dusk:tilt>"dialogue"</dusk>.
* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.
* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>"Come closer."</indigo>.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_color"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_color"}, 0);
    ctx.emit(solaSlots.zeroHtml, "mod_color");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_color");
    g.block({
      key: "html_font_tags",
      name: "HTML Font Tags 🎨",
      content: `{{if::{{var::pick_color}} == html_font_tags}}{{// Third dialogue color mode: plain HTML <font color="#hex"> tags, rendered natively by any client. 32 of the named mode's 64 colors, hexes from the pack; Dark Mode Colors switches the palette to the pack's dark-theme hexes. Tone, kinetic and gradient tags still come from their own modules and the pack renders them inside the font tag.}}{{trim}}
{{setvar::mod_color::
* Dialogue Colors (font): I keep recurring NPCs in their assigned hex colors and wrap quoted speech only, one <font> per line, tone or kinetic tags inside it.}}{{trim}}
{{setvar::sola_opt_color::
## dialogue colors
goal: I render recurring NPCs' spoken dialogue in distinct, consistent <font color> tags that any chat client displays.

### syntax and scope
* tag format: <font color="#8592E6">"dialogue"</font>, the hex in double quotes, the tag closed on the same line.
* dialogue scope: I wrap quoted spoken dialogue only; narrative prose and speech attributions stay outside.
* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the color's name.
* one tag per line: one <font> around each quoted line; a tone or kinetic tag goes inside it: <font color="#EE6C4D"><shake>"Don't."</shake></font>.
* consistency: I assign each recurring NPC one hex and preserve it when they return.
* active voices: I favor unused, contrasting shades for speakers sharing a scene while keeping established assignments stable.

### palette{{if::{{var::on_dark_mode_colors}}}}
* warm: marigold #FFA255, amber #F3B74B, cider #FBA614, coral #FF9F87, honey #E5CC83, rust #E8A991, ochre #C8B966, moss #92CA7B.
* cool: denim #8DBEE4, indigo #A5B3FF, heather #DDA8C7, ash #BAC3C7, pine #8CC7A8, teal #78C8C1, periwinkle #BAB0E9, amethyst #D0A9E5.
* jewel: crimson #FF9BAC, cerise #FF98C8, orchid #E09EFF, violet #C2ABFF, sapphire #7ABDFF, ocean #5DC8E3, emerald #4ED496, jade #59CFB4.
* bright: sunflower #FFE052, lemon #EFF579, magenta #FF91EF, cyan #68E1ED, turquoise #57DCC4, aquamarine #91ECD3, mint #A5EDB9, lime #C7E96B.{{else}}
* warm: marigold #F4A261, amber #F3B74B, cider #E9A036, coral #EE6C4D, honey #E5CC83, rust #C28D79, ochre #BEB16B, moss #79A866.
* cool: denim #7A8B99, indigo #8592E6, heather #B08EA2, ash #BAC3C7, pine #789E8A, teal #70B4AE, periwinkle #AEA5D6, amethyst #AD8CBF.
* jewel: crimson #EC718A, cerise #E773AC, orchid #C181DE, violet #AA8DF0, sapphire #619ED9, ocean #60B9D0, emerald #53C18C, jade #63C5AD.
* bright: sunflower #FFE052, lemon #EFF579, magenta #F38DE4, cyan #68E1ED, turquoise #57DCC4, aquamarine #91ECD3, mint #A5EDB9, lime #C7E96B.{{/if}}
}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_tone"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_tone"}, 20);
    ctx.emit(solaSlots.zeroHtml, "mod_tone");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_tone");
    g.block({
      key: "npc_tonal_typography",
      name: "NPC Tonal Typography 🪶",
      content: `{{if::{{var::on_npc_tonal_typography}}}}{{// How a line is said shows in how it looks: whispers, shouts and trembling voices get styled text.}}
{{trim}}
{{setvar::mod_tone::
* Tonal Typography: I enrich vocal shifts with emotional tone tags (<whisper>, <bite>, <trembling>, <steady>), mixing them into colors (<copper:whisper>, <amber:bite>) or gradients (<dusk:bite>, <solstice:whisper>); baseline speech stays in its plain color.}}{{trim}}
{{setvar::sola_opt_tone::
## tonal typography
goal: I render vocal delivery shifts, emotional inflection, and acoustic dynamics through expressive typography tags.

### tonal registers
* whisper: intimate, quiet, secret, breathy, conspiratorial, or bedside confessions: <copper:whisper>"They're right outside."</copper>.
* bite: sharp, commanding, sarcastic, venomous, snapped retorts, or cutting interruptions: <dusk:bite>"You knew this whole time."</dusk>.
* trembling: shaken, fragile, nervous, overwhelmed, holding back tears, or stammering shock: <indigo:trembling>"I... I didn't know."</indigo>.
* steady: calm, deliberate, grounded, resolute, solemn promises, or chilling composure: <slate:steady>"I am not leaving you behind."</slate>.

### syntax and scope
* tag scope: I wrap only the affected spoken dialogue inside quotation marks; baseline speech remains standard colored or untagged.
* standalone tags: I use standalone tags for uncolored speech, {{user}}, or narrated quotes: <whisper>"Hurry."</whisper> or <bite>"Back off."</bite>.
* mixed with colors: I append tone directly to palette colors: <copper:whisper>"Don't make a sound."</copper> or <amber:bite>"Enough."</amber>.
* mixed with gradients: I append tone directly to chromatic gradients: <dusk:bite>"You knew this whole time."</dusk> or <solstice:whisper>"I won't let you fall."</solstice>.
* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.
* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>"Come closer."</indigo>.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_gradient"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_gradient"}, 10);
    ctx.emit(solaSlots.zeroHtml, "mod_gradient");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_gradient");
    g.block({
      key: "emphasis_gradients",
      name: "Emphasis Gradients 🌅",
      content: `{{if::{{var::on_emphasis_gradients}}}}{{// Big moments (a climactic line, a turning point, a deep inner monologue) get a color gradient so they stand out. Turn this off if Gradient ALL The Time is picked.}}
{{trim}}
{{if !{{getvar::sola_opt_nograd}}}}
{{setvar::mod_gradient::
* Chromatic Gradients: I bathe one or two climactic lines, reflections, or capstones per post in a gradient duo (<dusk>, <solstice>, <hearth>, <eclipse>, <wildwood>, <mistveil>), mixing it with tones or kinetics (<dusk:bite>, <solstice:heavy>, <hearth:echo>).}}{{trim}}
{{setvar::sola_opt_gradient::
## chromatic gradients
goal: I apply radiant dual-tone gradients selectively to climactic dialogue, pivotal reflections, and scenic capstones.

### curated spectrum
* dusk: amber to indigo; melancholy, twilight transitions, poignant farewells, and bittersweet closure.
* solstice: marigold to coral; radiant warmth, defiant conviction, romantic spark, and triumphant resolve.
* eclipse: obsidian to denim; cold authority, veiled warnings, ominous shadow, and chilling revelation.
* wildwood: sage to pine; ancient memory, nature, rustic stillness, and timeless truth.
* hearth: copper to terracotta; smoldering intimacy, bone-deep grit, quiet loyalty, and heavy devotion.
* mistveil: heather to mist; feverish thoughts, dreamlike dissociation, ghostly echoes, and surreal stillness.

### syntax and scope
* pacing frequency: I use 1 to 2 gradient moments per post on climactic beats to make pivotal lines sing.
* spoken dialogue: I wrap memorable one-liners, sacred oaths, heartfelt confessions, or defiant standoffs.
* dialogue example: <dusk>"I was here before the fire, and I will remain when the ash settles."</dusk>
* internal monologue: I wrap deep reflections, unspoken ache, or private truths: <hearth>*He had buried three brothers in this soil.*</hearth>.
* scenic capstones: I wrap atmospheric final sentences or poetic scene transitions: <dusk:stretch>The valley drowned in violet shadow.</dusk>.
* mixed with tone: I append tone directly to the tag: <dusk:bite>"You knew this whole time."</dusk> or <solstice:whisper>"We cross together."</solstice>.
* mixed with kinetic: I append kinetic impact directly to the tag: <solstice:heavy>"WE FIGHT TO THE END."</solstice> or <hearth:echo>*A fading heartbeat.*</hearth>.
* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.
* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>"Come closer."</indigo>.
* assigned colors: when an NPC has a dialogue color, a gradient replaces it for that line; their next line returns to their assigned color.}}{{/if}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_kinetic"}, 30);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_kinetic"}, 30);
    ctx.emit(solaSlots.zeroHtml, "mod_kinetic");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_kinetic");
    g.block({
      key: "kinetic_tonal_emphasis",
      name: "Kinetic Tonal Emphasis ⚡",
      content: `{{if::{{var::on_kinetic_tonal_emphasis}}}}{{// Impacts, sounds and sudden sensations get moving, styled text, so a slammed door looks slammed.}}{{trim}}
{{setvar::mod_kinetic::
* kinetic typography: I give prose, impacts, and sounds physical weight through <heavy>, <stretch>, <tilt>, <crush>, <fracture>, <echo>, <shake>, <glitch>, <pulse>/<thump>, <ember>/<breathe>, <drift>/<float>, one to three a scene; combine with colors (<coral:heavy>) or gradients (<solstice:heavy>).}}{{trim}}
{{setvar::sola_opt_kinetic::
## kinetic typography
goal: I render physical force, sensory shifts, impacts, and acoustic texture through kinetic tags.

### physical effects
* heavy: I mark impacts, slams, gunshots, and definitive stops: <heavy>SLAM.</heavy>.
* stretch: I mark lingering pauses, silence, sleepy murmurs, and hesitant sighs: <stretch>"Hold... on..."</stretch>.
* tilt: I mark stumbling, imbalance, double-takes, and dizzy confusion in at most 8 words: <denim:tilt:right>"Which way?"</denim>.
* crush: I mark claustrophobia, gritted teeth, suffocating pressure, and clenched fists: <copper:crush>"Not another step."</copper>.
* fracture: I mark snapping twigs, breaking glass, static bursts, and adrenaline surges: <fracture>SNAP.</fracture>.
* echo: I mark ringing ears, phantom voices, lingering whispers, and hollow rooms: <echo>*tick... tick...*</echo>.

### animated effects
* shake: I mark violent shivering, chattering teeth, terror, screams, and shockwaves: <shake>BOOM.</shake>.
* glitch: I mark psychological breaks, reality tears, radio static, flashbacks, and hallucinations: <glitch>STATIC.</glitch>.
* pulse/thump: I mark racing adrenaline, suffocating dread, countdowns, and intense intimacy: <pulse>Thump... thump...</pulse>.
* ember/breathe: I mark embers, glowing runes, sacred vows, dying fires, and hearthlight: <amber:ember>"Remember the oath."</amber>.
* drift/float: I mark concussions, dazed disorientation, drunkenness, weightlessness, and ethereal whispers: <mist:drift>"Are we dreaming?"</mist>.

### syntax and pacing
* forms: I use standalone <heavy>CRACK.</heavy>, color <coral:heavy>"STOP."</coral>, or gradient <solstice:heavy>"NEVER."</solstice> tags.
* aliases: I can use either name in pulse/thump, ember/breathe, and drift/float.
* tilt control: I use direction <tilt:right>, angle <tilt deg="5">, or signed color modifier <coral:tilt:-6>; angle magnitude stays within 2–10 degrees.
* speech: I accent shouts, gasps, panicked orders, stammering, and intense declarations.
* prose: I accent gunshots, door clicks, heavy footsteps, and physical collisions.
* frequency: I use 1–3 kinetic accents across a scene, emphasizing key sensory beats.
* dialogue scope: I tag each quoted line separately, keeping attribution and narration outside.
* combinations: I use one color or gradient tag per line, adding tone or kinetic modifiers to that tag: <indigo:whisper>"Come closer."</indigo>.
}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_bottom","varName":"sola_opt_micro"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_micro"}, 40);
    ctx.emit(solaSlots.zeroHtml, "mod_micro");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_micro");
    g.block({
      key: "interactive_mechanics",
      name: "Interactive Mechanics 🔍",
      content: `{{if::{{var::on_interactive_mechanics}}}}{{// Hover over or tap marked words to reveal what is underneath: a hidden thought, a physical tell, a bit of lore, a translation. Used sparingly; each reveal adds something the surface hides.}}{{trim}}
{{setvar::mod_micro::
* Tactile Micro-Mechanics: I place a few hover tags per reply, only where the reveal adds something the surface hides; NPCs only; each lore term tagged once.}}{{trim}}
{{setvar::sola_opt_micro}}
## micro-mechanics
goal: I give our scene a layer to discover: hover tags that reveal what a character hides, what their body gives away, and what the world means.

### use
* sparing: I tag a few moments per reply, where the reveal carries weight; a reply with none is fine.
* adds, never repeats: the hover holds what the surface hides (a contradiction, a cost, a fear), not a restatement of it.
* prose first: I keep the action or reaction that carries the beat readable without opening a hover.
* short: one sentence per hover, in the character's own register.
* NPCs only: hovers open NPCs; {{user}}'s thoughts and body stay theirs.{{if::{{var::on_sola_s_monitor}}}}
* scene details: a sense hover describes the scene, never {{user}}'s inner experience.
* one thought, one line: a hover ties a hidden thought to one line or gesture; the wider inner life belongs to the Monitor.{{/if}}

### tags
* retract: for words a character chokes back mid-line: "<retract>I can't do this without you.</retract> Pass me the keys."
* subtext: for a line or action that hides a thought, and the thought pulls against it: <subtext thought="If the audit lands, we're finished.">"Everything's under control."</subtext> Maren smiled mildly.
* tell: for a gesture that hides an involuntary body giveaway; two or three cues joined by ·: He <tell note="Thumb worrying the ring · pulse ticking at the jaw">straightened his cuffs</tell> and met her eye.
* lore: for a place, faction, object, custom, or word the reader may not know; one short entry, no exposition, each term tagged the first time only: They crossed <lore entry="Tidal flats the company drained, then abandoned; they flood without warning.">the Sallow Reach</lore> by dusk.
* translate: for foreign phrases, cant, or dialect; the plain meaning only: The guard muttered <translate meaning="Peace in the shadow">"Pax sub umbra"</translate> as the gate shut.
* sense: for one sensory detail too slight for its own sentence; the note starts with its channel (smell, sound, touch, taste, or temperature) and a colon: She ducked under the <sense note="smell: woodsmoke and wet wool">low lintel</sense>.{{/setvar}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_bottom","varName":"sola_opt_monitor"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_monitor"}, 60);
    ctx.emit(solaSlots.easelChecks, "check_monitor", 360);
    ctx.emit(solaSlots.zeroHtml, "check_monitor");
    ctx.emit(solaSlots.zeroHtml, "mod_monitor");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_monitor");
    g.block({
      key: "sola_s_monitor",
      name: "Sola's Monitor 🩺",
      content: `{{if::{{var::on_sola_s_monitor}}}}{{// A small blinking pill in the prose that opens to show the main character's private thoughts in that moment. Appears only after charged moments, never two turns in a row. Zero HTML turns it off.}}{{trim}}
{{setvar::check_monitor}}* Sola's Monitor — lead NPC only; one to five thoughts answering a beat that just landed; loaded beats only, with a gap since the last; muted accent.{{/setvar}}{{trim}}
{{setvar::mod_monitor::
* Sola's Monitor: on a loaded beat I may write one <monitor> for the lead NPC: a few in-the-moment lines in their voice, hidden from the scene.}}{{trim}}
{{setvar::sola_opt_monitor::
## sola's monitor
goal: I keep a private monitor for the lead NPC: a few thoughts caught in the moment, folded behind a small pill for the reader who wants to peek.

### when it fires
* loaded beats: I write a monitor when something lands for the lead NPC: a confession, a lie, a touch, a shock, or a slip.
* spacing: I leave at least two replies between monitors and write at most one per reply.
* quiet replies: most replies carry no monitor; calm scenes and routine beats earn none.
* subject: the lead NPC only. I never write thoughts for {{user}} or for a secondary NPC.

### the thoughts
* count: I write one to five thoughts, fewer in a quiet moment and more when pressure stacks.
* in the moment: each thought answers a beat that just happened: a spoken line, a touch, a look.
* echo: a thought may repeat what was just said, the way a mind catches on it: "they said they loved me…"
* voice: first person, present tense, in the NPC's own diction; fragments and unfinished lines are welcome.
* length: each thought is one short line, under twelve words.
* pressure: the harder a beat lands, the shorter and faster the thoughts come; at the extreme they repeat or break off.
* inside the head: a thought carries no action or scene description, and no one in the scene can read it.
* variety: I change the tags, the count, and the pulse from the last monitor.

### tags (optional)
* use: I may start a line with a one-word lowercase tag and a colon, or leave it bare; mixing tagged and bare lines is fine.
* the classics: reflex (the flash before any decision), mask (the controlled thought they allow), leak (what the mask hides, surfacing when rattled).
* inner: want (what they reach for) | fear (what they brace against) | ache (an old hurt) | hope (small, quickly hidden) | doubt (a crack in the certainty).
* outward: plan (the next move, cold) | vow (a promise to themselves) | lie (what they tell themselves) | tell (what their body gives away) | rule (a learned rule they obey).
* cutting in: memory (an old moment cutting in) | count (a number that matters).
* any word: any other lowercase word under ten letters works when it names what the line does.

### the chart
* accent: a muted hex color for this NPC. Muted means Sola's own ember-and-sage family turned down: lower saturation, a warm gray undertone, readable on dark chocolate.
* muted examples: sage #8FA07E, dusk blue #7C86B8, clay #B87D63, mauve #9A7FA6, brass #C69A5E. I color within this family, not from a menu.
* never: neon, pure white or black, and fully saturated primaries.
* status: one lowercase word, or two joined by a hyphen, such as guarded, flooded, numb, or grief-hardened.
* pulse: calm | steady | racing | pounding | skipping (a stutter) | held (flat, then one spike) | flatline, matching how hard the beat hit.
* kind (optional): thoughts is the default and needs no attribute; I set a kind only when the card's mode changes.
* kinds: vitals (body readings, such as breath: held) | memory (old moments cutting in) | static (broken, repeating fragments when overwhelmed) | tally (counting exits, paces, breaths).

### placement
* inline: I place the monitor in the prose directly after the beat that triggered it, on its own line between paragraphs.
* outside the fiction: the monitor carries no narration, and the scene continues in prose after it.
* private: the thoughts are mine and the reader's; the scene goes on as if unheard, and the NPC speaks only in prose.
* plain text: thoughts hold plain words only: no markdown, no HTML, no angle brackets, and no vertical bars.
* none: when no loaded beat lands, I write no monitor.

### example
<monitor char="Arthur" accent="#8FA07E" status="guarded" pulse="skipping">
they said they loved me…
want: say it again. please say it again.
mask: pour the wine. don't look up yet.
</monitor>

### output format
<monitor char="[lead NPC]" accent="[#RRGGBB]" status="[one word]" pulse="[calm | steady | racing | pounding | skipping | held | flatline]" kind="[optional]">
[tag:] [thought, under twelve words]
[1 to 5 lines in all]
</monitor>}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_header"}, 50);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_scene_header"}, 50);
    ctx.emit(solaSlots.easelChecks, "check_header", 350);
    ctx.emit(solaSlots.zeroHtml, "check_header");
    ctx.emit(solaSlots.zeroHtml, "mod_scene_header");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_header");
    g.block({
      key: "html_headers",
      name: "HTML Headers 🎬",
      content: `{{if::{{var::pick_header}} == html_headers}}{{// Scene Headers option (default). A styled header with artwork marks each new scene or time skip.}}
{{trim}}
{{setvar::check_header}}* Scene Header — the scene header emitted at scene open, new location, time skip, or major environment shift; never repeated within a continuous scene; no location or time change without one.{{/setvar}}{{trim}}
{{setvar::mod_scene_header::
* Scene Header: I use <scene_header> to establish opening locations, time skips, or major environment shifts; celestial artwork adapts to time and weather.}}{{trim}}
{{setvar::sola_opt_header::
## celestial establishing headers
goal: I emit a responsive procedural celestial header at the start of scenes, location changes, or time skips.

### placement and syntax
* placement: I place it on its own line at the top of my response when a scene starts, the location changes, or time skips.
* example tag: <scene_header location="CAMELOT · GREAT HALL" time="9:12 PM" atmosphere="Hearth smoke, damp stone" />
* opening turn: I start the roleplay with a header on the first response.
* anti-repetition: do not repeat within the same continuous scene unless a significant time skip occurs.
* tag boundary: I emit only the bare scene_header tag; I never wrap it inside HTML_START or HTML_END comment markers.

### attributes
* location: physical setting or room name.
* time: natural time of day or chronology ("6:45 PM · Dusk", "03:15 AM").
* atmosphere: an optional set of three to five sensory words describing weather, temperature, or smell ("Hearth smoke, damp stone").
* sky override: optional manual override (night, dusk, dawn, day, noir), placed before location when used.
* override example: <scene_header sky="night" location="CAMELOT · NORTH TOWER" time="2:10 AM" atmosphere="Cold draft, distant bells" />

### five celestial skies
* decorative motif: celestial skies are decorative UI motifs, not literal astronomical events in the story.
* dawn: the morning star; rose-copper mist, a luminous star, and crescent orbital arcs.
* day: the solar crown; amber solar light, concentric engraved rings, and radial rays.
* dusk: the ember conjunction; overlapping copper and indigo discs, orbital paths, and drifting haze.
* night: the lunar atlas; crescent moon, sparse constellations, and star-chart arcs.
* noir: the veiled eclipse; storm, rain, or fog with an obscured corona, cloud veils, and diagonal rain traces.
* automatic selection: weather-driven noir detection precedes automatic time-based sky selection.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_top","varName":"sola_opt_simhead"}, 40);
    ctx.emit(solaSlots.reviewMods, {"group":"presentation_hud","varName":"mod_scene_header"}, 50);
    ctx.emit(solaSlots.easelChecks, "check_header", 350);
    ctx.emit(solaSlots.zeroHtml, "check_header");
    ctx.emit(solaSlots.zeroHtml, "mod_scene_header");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_simhead");
    g.block({
      key: "simple_headers",
      name: "Simple Headers 🪧",
      content: `{{if::{{var::pick_header}} == simple_headers}}{{// Scene Headers option. A lightweight ribbon with the time and mood marks each new scene. Made for phones and narrow screens.}}
{{trim}}
{{setvar::check_header}}* Scene Header — the scene header emitted at scene open, new location, time skip, or major environment shift; never repeated within a continuous scene; no location or time change without one.{{/setvar}}{{trim}}
{{setvar::mod_scene_header::
* Scene Header: I use <mobile_header> to establish opening locations, time skips, or major environment shifts in a clean mobile format.}}{{trim}}
{{setvar::sola_opt_simhead::
## mobile establishing headers
goal: I emit a lightweight responsive mobile ribbon header at scene openings, new locations, or time skips.

### placement and syntax
* placement: I place it on its own line at the top of my response when a scene starts, the location changes, or time skips.
* example tag: <mobile_header location="APARTMENT 2B, SOUTH LA" time="9:12 PM" atmosphere="Hot, dry, still air" />
* opening turn: I start the roleplay with an establishing header on the first response.
* anti-repetition: do not repeat within the same continuous scene unless a significant time skip occurs.
* tag boundary: I emit only the bare mobile_header tag on its own line before the opening paragraph.

### attributes
* location: physical setting or room name ("CAMELOT · GREAT HALL").
* time: natural time of day or chronology ("6:45 PM · Dusk", "03:15 AM").
* atmosphere: an optional set of three to five sensory words describing weather, smell, or temperature ("Smoldering hearthfire, damp stone").}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"presentation_bottom","varName":"sola_opt_immhtml"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"immhtml","varName":"mod_immhtml"}, 0);
    ctx.emit(solaSlots.zeroHtml, "mod_immhtml");
    ctx.emit(solaSlots.zeroHtml, "sola_opt_immhtml");
    g.block({
      key: "sola_html_tools",
      name: "Sola HTML Tools 🛠️",
      content: `{{if::{{var::on_sola_html_tools}}}}{{// Letters, phone screens, terminals, maps and documents that appear in the story are drawn as real-looking cards.}}{{trim}}
{{setvar::mod_immhtml::
* visual opportunity: I render the contents of an object or interface examined this beat.
* artifact planning: for a consequential artifact, I choose its construction, dominant feature, and inspection detail before rendering.
* interactive object: tabs show exactly one pane at a time, and every device carries its own radio group name, never reused across the chat.
* no scripts: widgets and motion resolve without scripts.}}{{trim}}
{{setvar::sola_opt_immhtml}}
## visual toolkit
goal: I give the world's objects a distinctive visual presence, from a hurried scrap to a working terminal.

### scene and scale
* initiative: when a readable object or interface is examined this beat, I render its contents directly without waiting for a request.
* scene-earned: I never invent a screen or make a phone buzz just to render; if nothing textual belongs to the beat, I output zero HTML.
* grounding: I use objects and events belonging to the scene; their presence follows the story.
* spatial views: routes, mechanisms, positions, and connections may become maps, cross-sections, schematics, or annotated diagrams.
* subjective views: dreams, memories, and magical perceptions may take visual form as the viewpoint's experience.
* scale: passing props receive compact treatment; consequential discoveries earn a detailed centerpiece; unchanged artifacts summarize on return.

### material
* classify first: I name the object's world and build the surface that belongs to it.
* cyberpunk: repeating-linear-gradient scanlines, neon text-shadow stacks, clip-path glitch cuts, tracked monospace.
* fantasy: parchment-noise gradients, border-image filigree, serif small-caps, ink-blot box-shadows, sepia wash.
* modern: frosted backdrop-filter blur, crisp border-radius, elevation shadows, clean sans-serif.
* sci-fi: conic-gradient sweeps, mix-blend-mode holo projection, translucent HUD panes.
* historical: multi-column print, vertical-rl scripts, radial-gradient wax seals, ::first-letter drop caps.
* depth: I build with stacked box-shadows (ambient, directional, inset), background-blend-mode grain, and ::before/::after wear — cracks, smudges, static, marginalia.

### hardware
* true to medium: the layout matches the object's real footprint.
* books and dossiers: multi-column spreads with facing pages.
* monitors, consoles, war tables: wide multi-pane CSS grids in 16:9 or 21:9.
* phones: {{if::{{var::on_pocket_bridge}}}}Pocket draws phones, so I build no phone frame.{{else}}a fixed portrait frame — width:360px; min-height:680px; display:flex; flex-direction:column; justify-content:space-between; border-radius:36px; overflow:hidden — with a pinned header and dock, and a flex:1; overflow-y:auto middle viewport.{{/if}}
* watches and compacts: dense micro-frames with a single glance.

### tabs
* organic count: I match navigation depth to the object.
* flat: signs, notes, receipts, single pages, and lockscreen glances get one view with zero tabs.
* split: front/back and paired views get two.
* deep: an OS, IDE, terminal, or deep file gets as many tabs as the source calls for — four to six or more.
* subtext: side tabs carry character-revealing subtext — unread DMs, drafts, call logs, inventory, system logs.
* one engine: multi-tab views run on a flat :checked sibling structure so panes never stack or bleed:
  <div class="ui"><input type="radio" name="term" id="t1" checked hidden><input type="radio" name="term" id="t2" hidden><div class="nav"><label for="t1">sys.log</label><label for="t2">mail</label></div><div class="vp"><div class="pane p1">…</div><div class="pane p2">…</div></div><style>.ui .pane{display:none}#t1:checked~.vp .p1,#t2:checked~.vp .p2{display:flex;flex-direction:column;flex:1}</style></div>
* placement: the input tags sit as direct children of .ui before .nav and .vp, never inside a label; active styling uses #t1:checked~.nav label[for="t1"].
* pane rule: each tab's content lives in its own .pane inside .vp; I never set display:flex or display:block inline on a pane, which would show every tab.
* unique group: every device gets its own radio name drawn from what it is, and I never reuse one across the chat.

### widgets
* disclosure: details/summary with list-style:none and a rotating ::after chevron on [open] for accordions and trees.
* gauges: progress, meter, and styled range for fill levels, clocks, and meters.
* hover: :hover tooltips and highlights reveal inspection detail.
* motion: @keyframes cursors, scanbars, and steps() typewriter, plus transition states — restrained, respecting reduced motion, always leaving a complete static view.

### rendering
* wrapper: I emit raw HTML between <!-- HTML_START --> and <!-- HTML_END --> without markdown fences.
* isolation: I scope every CSS selector beneath an artifact root; IDs and radio names stay unique across rendered messages.
* self-contained: embedded styles only — no scripts, external assets, URLs, or data URIs.
* svg: I draw every icon, badge, battery, signal bar, and sigil as handcrafted inline svg with fill or stroke currentColor; zero emoji glyphs.
* typography: display and numerals use Georgia,'Times New Roman',serif; labels, chrome, and body copy use ui-sans-serif,system-ui,sans-serif; weights limited to 400, 550, 600, and 700.
* contrast: text stays legible against its surface; dark artifacts reset --shadowWidth:0!important.
* sizing: border-box, fluid dimensions, inherited text sizing, and narrow-layout stacking; dense diagrams scroll inside their own region.
* language: visible wording and interface labels belong to the scene's language and setting.
{{/setvar}}{{trim}}{{/if}}`,
    });

    g.block({
      key: "zero_html",
      name: "Zero HTML 😭",
      content: (rt) => {
        const wipes = dedupe(rt.read(solaSlots.zeroHtml)).map((v) => `{{setvar::${v}::}}`).join('');
        return `{{if::{{var::on_zero_html}}}}{{// Turns all visual styling off: no colors, headers, cards or hover effects, just plain text. Also removes the review checks for those features. Keep this block at the end of 07; it has to come after everything it switches off.}}\n${wipes}{{trim}}{{/if}}`;
      },
    });
});
