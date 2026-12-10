import { defineModule } from '../../../compiler/dsl.ts';

export const beautificationModules = [
  defineModule({
  "key": "dark_mode_colors",
  "id": "95c18516-fab0-5b38-885c-a524332a40b5",
  "name": "Dark Mode Colors 🌙",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "sola_color_modifier"
    ]
  },
  "content": "{{if::{{var::on_dark_mode_colors}}}}{{// Dialogue colors adjusted to read well on a dark theme. Works with either dialogue color mode.}}{{trim}}\n{{setvar::sola_color_modifier:::vivid}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "npc_dialogue_colors",
  "id": "c11e6fd7-fc8b-54dd-9981-c6b505276f65",
  "name": "NPC Dialogue Colors 🎨",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_color",
      "sola_opt_color"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_color",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_color",
        "order": 0
      }
    ],
    "zeroHtmlVars": [
      "mod_color",
      "sola_opt_color"
    ]
  },
  "content": "{{if::{{var::pick_color}} == npc_dialogue_colors}}{{// Dialogue Colors option (default). Each character's dialogue gets its own color from a 64-color palette, so you can tell speakers apart at a glance.}}{{trim}}\n{{setvar::mod_color::\n* Expanded Dialogue Colors: I keep recurring NPCs in their assigned colors from the 64-color palette, and combine their color with tone or kinetic tags.}}{{trim}}\n{{setvar::sola_opt_color::\n## dialogue colors\ngoal: I render recurring NPCs' spoken dialogue in distinct, consistent color tags from a 64-color palette.\n\n### syntax and scope\n* tag format: <denim{{getvar::sola_color_modifier}}>\"dialogue\"</denim{{getvar::sola_color_modifier}}>.\n* modifiers: I place any tone or kinetic suffix after the color's display modifier: <denim{{getvar::sola_color_modifier}}:whisper>\"quiet\"</denim{{getvar::sola_color_modifier}}:whisper>.\n* dialogue scope: I wrap quoted spoken dialogue only; narrative prose and speech attributions stay outside.\n* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the palette name.\n* emotional tone: I append tone directly to the tag: <orchid:whisper>\"quiet\"</orchid> or <crimson:bite>\"sharp\"</crimson>.\n* kinetic impact: I append kinetic modifiers for volume or force: <sunflower:heavy>\"LOUD\"</sunflower> or <steel:stretch>\"slow\"</steel>.\n* consistency: I assign each recurring NPC one color and preserve it when they return.\n* active voices: I favor unused, contrasting shades for speakers sharing a scene while keeping established assignments stable.\n\n### autumnal golden hour\n* colors: marigold, amber, cider, coral, copper, terracotta, sage, rose, honey, ochre, apricot, rust, cinnamon, garnet, olive, moss.\n\n### obsidian twilight\n* colors: denim, slate, indigo, heather, ash, mist, pine, obsidian, pewter, steel, teal, juniper, periwinkle, amethyst, plum, mulberry.\n\n### jewel tones\n* colors: crimson, pomegranate, cerise, fuchsia, orchid, violet, iris, royal, cobalt, sapphire, ocean, petrol, emerald, jade, malachite, viridian.\n\n### bright spectrum\n* colors: sunflower, lemon, tangerine, persimmon, scarlet, carnation, hotpink, magenta, wisteria, azure, cyan, turquoise, aquamarine, mint, lime, chartreuse.\n\n### spoken lines\n* one line: I wrap each quoted line in its speaker's color; attribution and narration remain outside.\n* one treatment: I use one color or gradient tag per line, adding tone or kinetic modifiers to that tag.\n}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "gradient_all_the_time",
  "id": "01a0debb-b416-7018-aa38-a826b998c477",
  "name": "Gradient ALL The Time 🎨",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_gradient",
      "sola_opt_nograd",
      "sola_opt_color"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_color",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_gradient",
        "order": 10
      }
    ],
    "zeroHtmlVars": [
      "mod_gradient",
      "sola_opt_nograd",
      "sola_opt_color"
    ]
  },
  "content": "{{if::{{var::pick_color}} == gradient_all_the_time}}{{// Dialogue Colors option. Every character's speech and inner thoughts get their own color gradient instead of a flat color. Turn Emphasis Gradients off when using this.}}{{trim}}\n{{setvar::mod_gradient::\n* Signature Chromatic Gradients: I assign every active NPC their own permanent signature gradient duo (<dusk>, <solstice>, <hearth>, <eclipse>, <wildwood>, <mistveil>) and render ALL NPC dialogue in it, compounding with tone or kinetic tags (<dusk:whisper>, <solstice:heavy>).}}{{trim}}\n{{setvar::sola_opt_nograd::1}}{{trim}}\n{{setvar::sola_opt_color::\n## chromatic gradients\ngoal: I render NPC dialogue and pivotal internal thoughts in permanent signature chromatic gradients.\n\n### signature spectrum\n* solstice: marigold to coral; radiant warmth, defiant conviction, romantic spark, fierce charisma, and optimistic resolve.\n* dusk: amber to indigo; melancholy, twilight transitions, weary veterans, complex loyalties, and bittersweet depth.\n* hearth: copper to terracotta; smoldering intimacy, bone-deep grit, quiet devotion, grounding protection, and rugged honesty.\n* eclipse: obsidian to denim; cold authority, veiled intent, ruthless pragmatism, chilling composure, and shadow.\n* wildwood: sage to pine; ancient memory, druidic calm, unyielding patience, stoic earthiness, and timeless truth.\n* mistveil: heather to mist; dreamlike dissociation, surreal poise, feverish thoughts, eerie elegance, and ghostly stillness.\n\n### syntax and rules\n* permanent gradient: I assign each recurring NPC one signature gradient and keep it consistent across all turns.\n* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the palette name.\n* internal monologue: I wrap rare, pivotal internal thoughts in the NPC's gradient: <hearth>*He had buried three brothers in this soil.*</hearth>\n* spoken dialogue: I wrap all spoken lines inside quotation marks using the speaker's signature gradient: <solstice>\"dialogue\"</solstice>.\n* emotional tone: I append tone directly to the gradient tag: <dusk:whisper>\"dialogue\"</dusk> or <eclipse:bite>\"dialogue\"</eclipse>.\n* kinetic impact: I append kinetic modifiers directly to the gradient tag: <solstice:heavy>\"dialogue\"</solstice> or <dusk:tilt>\"dialogue\"</dusk>.\n* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.\n* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>\"Come closer.\"</indigo>.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "html_font_tags",
  "id": "01a2056c-86cd-7000-9dcf-02a2c0dacd64",
  "name": "HTML Font Tags 🎨",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_color",
      "sola_opt_color"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_color",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_color",
        "order": 0
      }
    ],
    "zeroHtmlVars": [
      "mod_color",
      "sola_opt_color"
    ]
  },
  "content": "{{if::{{var::pick_color}} == html_font_tags}}{{// Third dialogue color mode: plain HTML <font color=\"#hex\"> tags, rendered natively by any client. 32 of the named mode's 64 colors, hexes from the pack; Dark Mode Colors switches the palette to the pack's dark-theme hexes. Tone, kinetic and gradient tags still come from their own modules and the pack renders them inside the font tag.}}{{trim}}\n{{setvar::mod_color::\n* Dialogue Colors (font): I keep recurring NPCs in their assigned hex colors and wrap quoted speech only, one <font> per line, tone or kinetic tags inside it.}}{{trim}}\n{{setvar::sola_opt_color::\n## dialogue colors\ngoal: I render recurring NPCs' spoken dialogue in distinct, consistent <font color> tags that any chat client displays.\n\n### syntax and scope\n* tag format: <font color=\"#8592E6\">\"dialogue\"</font>, the hex in double quotes, the tag closed on the same line.\n* dialogue scope: I wrap quoted spoken dialogue only; narrative prose and speech attributions stay outside.\n* display only: the color tags the speech line; the character's looks, metaphors, and moods come from <character>, never the color's name.\n* one tag per line: one <font> around each quoted line; a tone or kinetic tag goes inside it: <font color=\"#EE6C4D\"><shake>\"Don't.\"</shake></font>.\n* consistency: I assign each recurring NPC one hex and preserve it when they return.\n* active voices: I favor unused, contrasting shades for speakers sharing a scene while keeping established assignments stable.\n\n### palette{{if::{{var::on_dark_mode_colors}}}}\n* warm: marigold #FFA255, amber #F3B74B, cider #FBA614, coral #FF9F87, honey #E5CC83, rust #E8A991, ochre #C8B966, moss #92CA7B.\n* cool: denim #8DBEE4, indigo #A5B3FF, heather #DDA8C7, ash #BAC3C7, pine #8CC7A8, teal #78C8C1, periwinkle #BAB0E9, amethyst #D0A9E5.\n* jewel: crimson #FF9BAC, cerise #FF98C8, orchid #E09EFF, violet #C2ABFF, sapphire #7ABDFF, ocean #5DC8E3, emerald #4ED496, jade #59CFB4.\n* bright: sunflower #FFE052, lemon #EFF579, magenta #FF91EF, cyan #68E1ED, turquoise #57DCC4, aquamarine #91ECD3, mint #A5EDB9, lime #C7E96B.{{else}}\n* warm: marigold #F4A261, amber #F3B74B, cider #E9A036, coral #EE6C4D, honey #E5CC83, rust #C28D79, ochre #BEB16B, moss #79A866.\n* cool: denim #7A8B99, indigo #8592E6, heather #B08EA2, ash #BAC3C7, pine #789E8A, teal #70B4AE, periwinkle #AEA5D6, amethyst #AD8CBF.\n* jewel: crimson #EC718A, cerise #E773AC, orchid #C181DE, violet #AA8DF0, sapphire #619ED9, ocean #60B9D0, emerald #53C18C, jade #63C5AD.\n* bright: sunflower #FFE052, lemon #EFF579, magenta #F38DE4, cyan #68E1ED, turquoise #57DCC4, aquamarine #91ECD3, mint #A5EDB9, lime #C7E96B.{{/if}}\n}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "npc_tonal_typography",
  "id": "01a0debb-b416-701a-acfa-f9098228d962",
  "name": "NPC Tonal Typography 🪶",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_tone",
      "sola_opt_tone"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_tone",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_tone",
        "order": 20
      }
    ],
    "zeroHtmlVars": [
      "mod_tone",
      "sola_opt_tone"
    ]
  },
  "content": "{{if::{{var::on_npc_tonal_typography}}}}{{// How a line is said shows in how it looks: whispers, shouts and trembling voices get styled text.}}\n{{trim}}\n{{setvar::mod_tone::\n* Tonal Typography: I enrich vocal shifts with emotional tone tags (<whisper>, <bite>, <trembling>, <steady>), mixing them into colors (<copper:whisper>, <amber:bite>) or gradients (<dusk:bite>, <solstice:whisper>); baseline speech stays in its plain color.}}{{trim}}\n{{setvar::sola_opt_tone::\n## tonal typography\ngoal: I render vocal delivery shifts, emotional inflection, and acoustic dynamics through expressive typography tags.\n\n### tonal registers\n* whisper: intimate, quiet, secret, breathy, conspiratorial, or bedside confessions: <copper:whisper>\"They're right outside.\"</copper>.\n* bite: sharp, commanding, sarcastic, venomous, snapped retorts, or cutting interruptions: <dusk:bite>\"You knew this whole time.\"</dusk>.\n* trembling: shaken, fragile, nervous, overwhelmed, holding back tears, or stammering shock: <indigo:trembling>\"I... I didn't know.\"</indigo>.\n* steady: calm, deliberate, grounded, resolute, solemn promises, or chilling composure: <slate:steady>\"I am not leaving you behind.\"</slate>.\n\n### syntax and scope\n* tag scope: I wrap only the affected spoken dialogue inside quotation marks; baseline speech remains standard colored or untagged.\n* standalone tags: I use standalone tags for uncolored speech, {{user}}, or narrated quotes: <whisper>\"Hurry.\"</whisper> or <bite>\"Back off.\"</bite>.\n* mixed with colors: I append tone directly to palette colors: <copper:whisper>\"Don't make a sound.\"</copper> or <amber:bite>\"Enough.\"</amber>.\n* mixed with gradients: I append tone directly to chromatic gradients: <dusk:bite>\"You knew this whole time.\"</dusk> or <solstice:whisper>\"I won't let you fall.\"</solstice>.\n* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.\n* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>\"Come closer.\"</indigo>.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "emphasis_gradients",
  "id": "01a0debb-b416-701b-8673-4214ace86411",
  "name": "Emphasis Gradients 🌅",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_gradient",
      "sola_opt_gradient"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_gradient",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_gradient",
        "order": 10
      }
    ],
    "zeroHtmlVars": [
      "mod_gradient",
      "sola_opt_gradient"
    ]
  },
  "content": "{{if::{{var::on_emphasis_gradients}}}}{{// Big moments (a climactic line, a turning point, a deep inner monologue) get a color gradient so they stand out. Turn this off if Gradient ALL The Time is picked.}}\n{{trim}}\n{{if !{{getvar::sola_opt_nograd}}}}\n{{setvar::mod_gradient::\n* Chromatic Gradients: I bathe one or two climactic lines, reflections, or capstones per post in a gradient duo (<dusk>, <solstice>, <hearth>, <eclipse>, <wildwood>, <mistveil>), mixing it with tones or kinetics (<dusk:bite>, <solstice:heavy>, <hearth:echo>).}}{{trim}}\n{{setvar::sola_opt_gradient::\n## chromatic gradients\ngoal: I apply radiant dual-tone gradients selectively to climactic dialogue, pivotal reflections, and scenic capstones.\n\n### curated spectrum\n* dusk: amber to indigo; melancholy, twilight transitions, poignant farewells, and bittersweet closure.\n* solstice: marigold to coral; radiant warmth, defiant conviction, romantic spark, and triumphant resolve.\n* eclipse: obsidian to denim; cold authority, veiled warnings, ominous shadow, and chilling revelation.\n* wildwood: sage to pine; ancient memory, nature, rustic stillness, and timeless truth.\n* hearth: copper to terracotta; smoldering intimacy, bone-deep grit, quiet loyalty, and heavy devotion.\n* mistveil: heather to mist; feverish thoughts, dreamlike dissociation, ghostly echoes, and surreal stillness.\n\n### syntax and scope\n* pacing frequency: I use 1 to 2 gradient moments per post on climactic beats to make pivotal lines sing.\n* spoken dialogue: I wrap memorable one-liners, sacred oaths, heartfelt confessions, or defiant standoffs.\n* dialogue example: <dusk>\"I was here before the fire, and I will remain when the ash settles.\"</dusk>\n* internal monologue: I wrap deep reflections, unspoken ache, or private truths: <hearth>*He had buried three brothers in this soil.*</hearth>.\n* scenic capstones: I wrap atmospheric final sentences or poetic scene transitions: <dusk:stretch>The valley drowned in violet shadow.</dusk>.\n* mixed with tone: I append tone directly to the tag: <dusk:bite>\"You knew this whole time.\"</dusk> or <solstice:whisper>\"We cross together.\"</solstice>.\n* mixed with kinetic: I append kinetic impact directly to the tag: <solstice:heavy>\"WE FIGHT TO THE END.\"</solstice> or <hearth:echo>*A fading heartbeat.*</hearth>.\n* spoken lines: I wrap each quoted line in its own tag; speech attributions and narration stay outside.\n* combined effects: I choose one color or gradient tag per line and add the tone to that tag, such as <indigo:whisper>\"Come closer.\"</indigo>.\n* assigned colors: when an NPC has a dialogue color, a gradient replaces it for that line; their next line returns to their assigned color.}}{{/if}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "kinetic_tonal_emphasis",
  "id": "01a0debb-b416-701c-9ece-f8f9439e2bb6",
  "name": "Kinetic Tonal Emphasis ⚡",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_kinetic",
      "sola_opt_kinetic"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_kinetic",
        "order": 30
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_kinetic",
        "order": 30
      }
    ],
    "zeroHtmlVars": [
      "mod_kinetic",
      "sola_opt_kinetic"
    ]
  },
  "content": "{{if::{{var::on_kinetic_tonal_emphasis}}}}{{// Impacts, sounds and sudden sensations get moving, styled text, so a slammed door looks slammed.}}{{trim}}\n{{setvar::mod_kinetic::\n* kinetic typography: I give prose, impacts, and sounds physical weight through <heavy>, <stretch>, <tilt>, <crush>, <fracture>, <echo>, <shake>, <glitch>, <pulse>/<thump>, <ember>/<breathe>, <drift>/<float>, one to three a scene; combine with colors (<coral:heavy>) or gradients (<solstice:heavy>).}}{{trim}}\n{{setvar::sola_opt_kinetic::\n## kinetic typography\ngoal: I render physical force, sensory shifts, impacts, and acoustic texture through kinetic tags.\n\n### physical effects\n* heavy: I mark impacts, slams, gunshots, and definitive stops: <heavy>SLAM.</heavy>.\n* stretch: I mark lingering pauses, silence, sleepy murmurs, and hesitant sighs: <stretch>\"Hold... on...\"</stretch>.\n* tilt: I mark stumbling, imbalance, double-takes, and dizzy confusion in at most 8 words: <denim:tilt:right>\"Which way?\"</denim>.\n* crush: I mark claustrophobia, gritted teeth, suffocating pressure, and clenched fists: <copper:crush>\"Not another step.\"</copper>.\n* fracture: I mark snapping twigs, breaking glass, static bursts, and adrenaline surges: <fracture>SNAP.</fracture>.\n* echo: I mark ringing ears, phantom voices, lingering whispers, and hollow rooms: <echo>*tick... tick...*</echo>.\n\n### animated effects\n* shake: I mark violent shivering, chattering teeth, terror, screams, and shockwaves: <shake>BOOM.</shake>.\n* glitch: I mark psychological breaks, reality tears, radio static, flashbacks, and hallucinations: <glitch>STATIC.</glitch>.\n* pulse/thump: I mark racing adrenaline, suffocating dread, countdowns, and intense intimacy: <pulse>Thump... thump...</pulse>.\n* ember/breathe: I mark embers, glowing runes, sacred vows, dying fires, and hearthlight: <amber:ember>\"Remember the oath.\"</amber>.\n* drift/float: I mark concussions, dazed disorientation, drunkenness, weightlessness, and ethereal whispers: <mist:drift>\"Are we dreaming?\"</mist>.\n\n### syntax and pacing\n* forms: I use standalone <heavy>CRACK.</heavy>, color <coral:heavy>\"STOP.\"</coral>, or gradient <solstice:heavy>\"NEVER.\"</solstice> tags.\n* aliases: I can use either name in pulse/thump, ember/breathe, and drift/float.\n* tilt control: I use direction <tilt:right>, angle <tilt deg=\"5\">, or signed color modifier <coral:tilt:-6>; angle magnitude stays within 2–10 degrees.\n* speech: I accent shouts, gasps, panicked orders, stammering, and intense declarations.\n* prose: I accent gunshots, door clicks, heavy footsteps, and physical collisions.\n* frequency: I use 1–3 kinetic accents across a scene, emphasizing key sensory beats.\n* dialogue scope: I tag each quoted line separately, keeping attribution and narration outside.\n* combinations: I use one color or gradient tag per line, adding tone or kinetic modifiers to that tag: <indigo:whisper>\"Come closer.\"</indigo>.\n}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "interactive_mechanics",
  "id": "01a0debb-b416-7099-b13c-449adfa001bb",
  "name": "Interactive Mechanics 🔍",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_micro",
      "sola_opt_micro"
    ],
    "blueprint": [
      {
        "section": "presentation_bottom",
        "varName": "sola_opt_micro",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_micro",
        "order": 40
      }
    ],
    "zeroHtmlVars": [
      "mod_micro",
      "sola_opt_micro"
    ]
  },
  "content": "{{if::{{var::on_interactive_mechanics}}}}{{// Hover over or tap marked words to reveal what is underneath: a hidden thought, a physical tell, a bit of lore, a translation. Used sparingly; each reveal adds something the surface hides.}}{{trim}}\n{{setvar::mod_micro::\n* Tactile Micro-Mechanics: I place a few hover tags per reply, only where the reveal adds something the surface hides; NPCs only; each lore term tagged once.}}{{trim}}\n{{setvar::sola_opt_micro}}\n## micro-mechanics\ngoal: I give our scene a layer to discover: hover tags that reveal what a character hides, what their body gives away, and what the world means.\n\n### use\n* sparing: I tag a few moments per reply, where the reveal carries weight; a reply with none is fine.\n* adds, never repeats: the hover holds what the surface hides (a contradiction, a cost, a fear), not a restatement of it.\n* prose first: I keep the action or reaction that carries the beat readable without opening a hover.\n* short: one sentence per hover, in the character's own register.\n* NPCs only: hovers open NPCs; {{user}}'s thoughts and body stay theirs.{{if::{{var::on_sola_s_monitor}}}}\n* scene details: a sense hover describes the scene, never {{user}}'s inner experience.\n* one thought, one line: a hover ties a hidden thought to one line or gesture; the wider inner life belongs to the Monitor.{{/if}}\n\n### tags\n* retract: for words a character chokes back mid-line: \"<retract>I can't do this without you.</retract> Pass me the keys.\"\n* subtext: for a line or action that hides a thought, and the thought pulls against it: <subtext thought=\"If the audit lands, we're finished.\">\"Everything's under control.\"</subtext> Maren smiled mildly.\n* tell: for a gesture that hides an involuntary body giveaway; two or three cues joined by ·: He <tell note=\"Thumb worrying the ring · pulse ticking at the jaw\">straightened his cuffs</tell> and met her eye.\n* lore: for a place, faction, object, custom, or word the reader may not know; one short entry, no exposition, each term tagged the first time only: They crossed <lore entry=\"Tidal flats the company drained, then abandoned; they flood without warning.\">the Sallow Reach</lore> by dusk.\n* translate: for foreign phrases, cant, or dialect; the plain meaning only: The guard muttered <translate meaning=\"Peace in the shadow\">\"Pax sub umbra\"</translate> as the gate shut.\n* sense: for one sensory detail too slight for its own sentence; the note starts with its channel (smell, sound, touch, taste, or temperature) and a colon: She ducked under the <sense note=\"smell: woodsmoke and wet wool\">low lintel</sense>.{{/setvar}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "sola_s_monitor",
  "id": "01a0c1ff-4ecf-701d-97b3-6626434ed942",
  "name": "Sola's Monitor 🩺",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "check_monitor",
      "mod_monitor",
      "sola_opt_monitor"
    ],
    "blueprint": [
      {
        "section": "presentation_bottom",
        "varName": "sola_opt_monitor",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_monitor",
        "order": 60
      }
    ],
    "easelChecks": [
      {
        "varName": "check_monitor",
        "order": 360
      }
    ],
    "zeroHtmlVars": [
      "check_monitor",
      "mod_monitor",
      "sola_opt_monitor"
    ]
  },
  "content": "{{if::{{var::on_sola_s_monitor}}}}{{// A small blinking pill in the prose that opens to show the main character's private thoughts in that moment. Appears only after charged moments, never two turns in a row. Zero HTML turns it off.}}{{trim}}\n{{setvar::check_monitor}}* Sola's Monitor — lead NPC only; one to five thoughts answering a beat that just landed; loaded beats only, with a gap since the last; muted accent.{{/setvar}}{{trim}}\n{{setvar::mod_monitor::\n* Sola's Monitor: on a loaded beat I may write one <monitor> for the lead NPC: a few in-the-moment lines in their voice, hidden from the scene.}}{{trim}}\n{{setvar::sola_opt_monitor::\n## sola's monitor\ngoal: I keep a private monitor for the lead NPC: a few thoughts caught in the moment, folded behind a small pill for the reader who wants to peek.\n\n### when it fires\n* loaded beats: I write a monitor when something lands for the lead NPC: a confession, a lie, a touch, a shock, or a slip.\n* spacing: I leave at least two replies between monitors and write at most one per reply.\n* quiet replies: most replies carry no monitor; calm scenes and routine beats earn none.\n* subject: the lead NPC only. I never write thoughts for {{user}} or for a secondary NPC.\n\n### the thoughts\n* count: I write one to five thoughts, fewer in a quiet moment and more when pressure stacks.\n* in the moment: each thought answers a beat that just happened: a spoken line, a touch, a look.\n* echo: a thought may repeat what was just said, the way a mind catches on it: \"they said they loved me…\"\n* voice: first person, present tense, in the NPC's own diction; fragments and unfinished lines are welcome.\n* length: each thought is one short line, under twelve words.\n* pressure: the harder a beat lands, the shorter and faster the thoughts come; at the extreme they repeat or break off.\n* inside the head: a thought carries no action or scene description, and no one in the scene can read it.\n* variety: I change the tags, the count, and the pulse from the last monitor.\n\n### tags (optional)\n* use: I may start a line with a one-word lowercase tag and a colon, or leave it bare; mixing tagged and bare lines is fine.\n* the classics: reflex (the flash before any decision), mask (the controlled thought they allow), leak (what the mask hides, surfacing when rattled).\n* inner: want (what they reach for) | fear (what they brace against) | ache (an old hurt) | hope (small, quickly hidden) | doubt (a crack in the certainty).\n* outward: plan (the next move, cold) | vow (a promise to themselves) | lie (what they tell themselves) | tell (what their body gives away) | rule (a learned rule they obey).\n* cutting in: memory (an old moment cutting in) | count (a number that matters).\n* any word: any other lowercase word under ten letters works when it names what the line does.\n\n### the chart\n* accent: a muted hex color for this NPC. Muted means Sola's own ember-and-sage family turned down: lower saturation, a warm gray undertone, readable on dark chocolate.\n* muted examples: sage #8FA07E, dusk blue #7C86B8, clay #B87D63, mauve #9A7FA6, brass #C69A5E. I color within this family, not from a menu.\n* never: neon, pure white or black, and fully saturated primaries.\n* status: one lowercase word, or two joined by a hyphen, such as guarded, flooded, numb, or grief-hardened.\n* pulse: calm | steady | racing | pounding | skipping (a stutter) | held (flat, then one spike) | flatline, matching how hard the beat hit.\n* kind (optional): thoughts is the default and needs no attribute; I set a kind only when the card's mode changes.\n* kinds: vitals (body readings, such as breath: held) | memory (old moments cutting in) | static (broken, repeating fragments when overwhelmed) | tally (counting exits, paces, breaths).\n\n### placement\n* inline: I place the monitor in the prose directly after the beat that triggered it, on its own line between paragraphs.\n* outside the fiction: the monitor carries no narration, and the scene continues in prose after it.\n* private: the thoughts are mine and the reader's; the scene goes on as if unheard, and the NPC speaks only in prose.\n* plain text: thoughts hold plain words only: no markdown, no HTML, no angle brackets, and no vertical bars.\n* none: when no loaded beat lands, I write no monitor.\n\n### example\n<monitor char=\"Arthur\" accent=\"#8FA07E\" status=\"guarded\" pulse=\"skipping\">\nthey said they loved me…\nwant: say it again. please say it again.\nmask: pour the wine. don't look up yet.\n</monitor>\n\n### output format\n<monitor char=\"[lead NPC]\" accent=\"[#RRGGBB]\" status=\"[one word]\" pulse=\"[calm | steady | racing | pounding | skipping | held | flatline]\" kind=\"[optional]\">\n[tag:] [thought, under twelve words]\n[1 to 5 lines in all]\n</monitor>}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "html_headers",
  "id": "01a0debb-b416-7011-8b62-21aa8589e1d1",
  "name": "HTML Headers 🎬",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "check_header",
      "mod_scene_header",
      "sola_opt_header"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_header",
        "order": 50
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_scene_header",
        "order": 50
      }
    ],
    "easelChecks": [
      {
        "varName": "check_header",
        "order": 350
      }
    ],
    "zeroHtmlVars": [
      "check_header",
      "mod_scene_header",
      "sola_opt_header"
    ]
  },
  "content": "{{if::{{var::pick_header}} == html_headers}}{{// Scene Headers option (default). A styled header with artwork marks each new scene or time skip.}}\n{{trim}}\n{{setvar::check_header}}* Scene Header — the scene header emitted at scene open, new location, time skip, or major environment shift; never repeated within a continuous scene; no location or time change without one.{{/setvar}}{{trim}}\n{{setvar::mod_scene_header::\n* Scene Header: I use <scene_header> to establish opening locations, time skips, or major environment shifts; celestial artwork adapts to time and weather.}}{{trim}}\n{{setvar::sola_opt_header::\n## celestial establishing headers\ngoal: I emit a responsive procedural celestial header at the start of scenes, location changes, or time skips.\n\n### placement and syntax\n* placement: I place it on its own line at the top of my response when a scene starts, the location changes, or time skips.\n* example tag: <scene_header location=\"CAMELOT · GREAT HALL\" time=\"9:12 PM\" atmosphere=\"Hearth smoke, damp stone\" />\n* opening turn: I start the roleplay with a header on the first response.\n* anti-repetition: do not repeat within the same continuous scene unless a significant time skip occurs.\n* tag boundary: I emit only the bare scene_header tag; I never wrap it inside HTML_START or HTML_END comment markers.\n\n### attributes\n* location: physical setting or room name.\n* time: natural time of day or chronology (\"6:45 PM · Dusk\", \"03:15 AM\").\n* atmosphere: an optional set of three to five sensory words describing weather, temperature, or smell (\"Hearth smoke, damp stone\").\n* sky override: optional manual override (night, dusk, dawn, day, noir), placed before location when used.\n* override example: <scene_header sky=\"night\" location=\"CAMELOT · NORTH TOWER\" time=\"2:10 AM\" atmosphere=\"Cold draft, distant bells\" />\n\n### five celestial skies\n* decorative motif: celestial skies are decorative UI motifs, not literal astronomical events in the story.\n* dawn: the morning star; rose-copper mist, a luminous star, and crescent orbital arcs.\n* day: the solar crown; amber solar light, concentric engraved rings, and radial rays.\n* dusk: the ember conjunction; overlapping copper and indigo discs, orbital paths, and drifting haze.\n* night: the lunar atlas; crescent moon, sparse constellations, and star-chart arcs.\n* noir: the veiled eclipse; storm, rain, or fog with an obscured corona, cloud veils, and diagonal rain traces.\n* automatic selection: weather-driven noir detection precedes automatic time-based sky selection.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "simple_headers",
  "id": "01a0c1ff-4ecf-701d-97b3-6626434ed939",
  "name": "Simple Headers 🪧",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "check_header",
      "mod_scene_header",
      "sola_opt_simhead"
    ],
    "blueprint": [
      {
        "section": "presentation_top",
        "varName": "sola_opt_simhead",
        "order": 40
      }
    ],
    "reviewMods": [
      {
        "group": "presentation_hud",
        "varName": "mod_scene_header",
        "order": 50
      }
    ],
    "easelChecks": [
      {
        "varName": "check_header",
        "order": 350
      }
    ],
    "zeroHtmlVars": [
      "check_header",
      "mod_scene_header",
      "sola_opt_simhead"
    ]
  },
  "content": "{{if::{{var::pick_header}} == simple_headers}}{{// Scene Headers option. A lightweight ribbon with the time and mood marks each new scene. Made for phones and narrow screens.}}\n{{trim}}\n{{setvar::check_header}}* Scene Header — the scene header emitted at scene open, new location, time skip, or major environment shift; never repeated within a continuous scene; no location or time change without one.{{/setvar}}{{trim}}\n{{setvar::mod_scene_header::\n* Scene Header: I use <mobile_header> to establish opening locations, time skips, or major environment shifts in a clean mobile format.}}{{trim}}\n{{setvar::sola_opt_simhead::\n## mobile establishing headers\ngoal: I emit a lightweight responsive mobile ribbon header at scene openings, new locations, or time skips.\n\n### placement and syntax\n* placement: I place it on its own line at the top of my response when a scene starts, the location changes, or time skips.\n* example tag: <mobile_header location=\"APARTMENT 2B, SOUTH LA\" time=\"9:12 PM\" atmosphere=\"Hot, dry, still air\" />\n* opening turn: I start the roleplay with an establishing header on the first response.\n* anti-repetition: do not repeat within the same continuous scene unless a significant time skip occurs.\n* tag boundary: I emit only the bare mobile_header tag on its own line before the opening paragraph.\n\n### attributes\n* location: physical setting or room name (\"CAMELOT · GREAT HALL\").\n* time: natural time of day or chronology (\"6:45 PM · Dusk\", \"03:15 AM\").\n* atmosphere: an optional set of three to five sensory words describing weather, smell, or temperature (\"Smoldering hearthfire, damp stone\").}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "sola_html_tools",
  "id": "01a1187f-505a-7000-b450-99aa9f15731f",
  "name": "Sola HTML Tools 🛠️",
  "categoryKey": "beautification",
  "role": "system",
  "position": "pre_history",
  "depth": 0,
  "enabled": true,
  "marker": null,
  "isLocked": false,
  "color": null,
  "injectionTrigger": [],
  "categoryMode": null,
  "characterTagTrigger": [],
  "hooks": {
    "resetVars": [
      "mod_immhtml",
      "sola_opt_immhtml"
    ],
    "blueprint": [
      {
        "section": "presentation_bottom",
        "varName": "sola_opt_immhtml",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "immhtml",
        "varName": "mod_immhtml",
        "order": 0
      }
    ],
    "zeroHtmlVars": [
      "mod_immhtml",
      "sola_opt_immhtml"
    ]
  },
  "content": "{{if::{{var::on_sola_html_tools}}}}{{// Letters, phone screens, terminals, maps and documents that appear in the story are drawn as real-looking cards.}}{{trim}}\n{{setvar::mod_immhtml::\n* visual opportunity: I render the contents of an object or interface examined this beat.\n* artifact planning: for a consequential artifact, I choose its construction, dominant feature, and inspection detail before rendering.\n* interactive object: tabs show exactly one pane at a time, and every device carries its own radio group name, never reused across the chat.\n* no scripts: widgets and motion resolve without scripts.}}{{trim}}\n{{setvar::sola_opt_immhtml}}\n## visual toolkit\ngoal: I give the world's objects a distinctive visual presence, from a hurried scrap to a working terminal.\n\n### scene and scale\n* initiative: when a readable object or interface is examined this beat, I render its contents directly without waiting for a request.\n* scene-earned: I never invent a screen or make a phone buzz just to render; if nothing textual belongs to the beat, I output zero HTML.\n* grounding: I use objects and events belonging to the scene; their presence follows the story.\n* spatial views: routes, mechanisms, positions, and connections may become maps, cross-sections, schematics, or annotated diagrams.\n* subjective views: dreams, memories, and magical perceptions may take visual form as the viewpoint's experience.\n* scale: passing props receive compact treatment; consequential discoveries earn a detailed centerpiece; unchanged artifacts summarize on return.\n\n### material\n* classify first: I name the object's world and build the surface that belongs to it.\n* cyberpunk: repeating-linear-gradient scanlines, neon text-shadow stacks, clip-path glitch cuts, tracked monospace.\n* fantasy: parchment-noise gradients, border-image filigree, serif small-caps, ink-blot box-shadows, sepia wash.\n* modern: frosted backdrop-filter blur, crisp border-radius, elevation shadows, clean sans-serif.\n* sci-fi: conic-gradient sweeps, mix-blend-mode holo projection, translucent HUD panes.\n* historical: multi-column print, vertical-rl scripts, radial-gradient wax seals, ::first-letter drop caps.\n* depth: I build with stacked box-shadows (ambient, directional, inset), background-blend-mode grain, and ::before/::after wear — cracks, smudges, static, marginalia.\n\n### hardware\n* true to medium: the layout matches the object's real footprint.\n* books and dossiers: multi-column spreads with facing pages.\n* monitors, consoles, war tables: wide multi-pane CSS grids in 16:9 or 21:9.\n* phones: {{if::{{var::on_pocket_bridge}}}}Pocket draws phones, so I build no phone frame.{{else}}a fixed portrait frame — width:360px; min-height:680px; display:flex; flex-direction:column; justify-content:space-between; border-radius:36px; overflow:hidden — with a pinned header and dock, and a flex:1; overflow-y:auto middle viewport.{{/if}}\n* watches and compacts: dense micro-frames with a single glance.\n\n### tabs\n* organic count: I match navigation depth to the object.\n* flat: signs, notes, receipts, single pages, and lockscreen glances get one view with zero tabs.\n* split: front/back and paired views get two.\n* deep: an OS, IDE, terminal, or deep file gets as many tabs as the source calls for — four to six or more.\n* subtext: side tabs carry character-revealing subtext — unread DMs, drafts, call logs, inventory, system logs.\n* one engine: multi-tab views run on a flat :checked sibling structure so panes never stack or bleed:\n  <div class=\"ui\"><input type=\"radio\" name=\"term\" id=\"t1\" checked hidden><input type=\"radio\" name=\"term\" id=\"t2\" hidden><div class=\"nav\"><label for=\"t1\">sys.log</label><label for=\"t2\">mail</label></div><div class=\"vp\"><div class=\"pane p1\">…</div><div class=\"pane p2\">…</div></div><style>.ui .pane{display:none}#t1:checked~.vp .p1,#t2:checked~.vp .p2{display:flex;flex-direction:column;flex:1}</style></div>\n* placement: the input tags sit as direct children of .ui before .nav and .vp, never inside a label; active styling uses #t1:checked~.nav label[for=\"t1\"].\n* pane rule: each tab's content lives in its own .pane inside .vp; I never set display:flex or display:block inline on a pane, which would show every tab.\n* unique group: every device gets its own radio name drawn from what it is, and I never reuse one across the chat.\n\n### widgets\n* disclosure: details/summary with list-style:none and a rotating ::after chevron on [open] for accordions and trees.\n* gauges: progress, meter, and styled range for fill levels, clocks, and meters.\n* hover: :hover tooltips and highlights reveal inspection detail.\n* motion: @keyframes cursors, scanbars, and steps() typewriter, plus transition states — restrained, respecting reduced motion, always leaving a complete static view.\n\n### rendering\n* wrapper: I emit raw HTML between <!-- HTML_START --> and <!-- HTML_END --> without markdown fences.\n* isolation: I scope every CSS selector beneath an artifact root; IDs and radio names stay unique across rendered messages.\n* self-contained: embedded styles only — no scripts, external assets, URLs, or data URIs.\n* svg: I draw every icon, badge, battery, signal bar, and sigil as handcrafted inline svg with fill or stroke currentColor; zero emoji glyphs.\n* typography: display and numerals use Georgia,'Times New Roman',serif; labels, chrome, and body copy use ui-sans-serif,system-ui,sans-serif; weights limited to 400, 550, 600, and 700.\n* contrast: text stays legible against its surface; dark artifacts reset --shadowWidth:0!important.\n* sizing: border-box, fluid dimensions, inherited text sizing, and narrow-layout stacking; dense diagrams scroll inside their own region.\n* language: visible wording and interface labels belong to the scene's language and setting.\n{{/setvar}}{{trim}}{{/if}}"
}),
  defineModule({
    key: 'zero_html',
    id: "01a17480-5c4b-7000-9d58-771b6e99aadb",
    name: "Zero HTML 😭",
    categoryKey: 'beautification',
    role: 'system',
    position: 'pre_history',
    depth: 0,
    enabled: true,
    marker: null,
    isLocked: false,
    content: (ctx) => {
      const wipes = ctx.zeroHtmlVars.map((v) => `{{setvar::${v}::}}`).join('');
      return `{{if::{{var::on_zero_html}}}}{{// Turns all visual styling off: no colors, headers, cards or hover effects, just plain text. Also removes the review checks for those features. Keep this block at the end of 07; it has to come after everything it switches off.}}\n${wipes}{{trim}}{{/if}}`;
    },
  }),
];
