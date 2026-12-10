import { defineModule } from '../../../compiler/dsl.ts';

export const explicitModules = [
  defineModule({
  "key": "explicit_tone",
  "id": "01a0debb-b416-7026-a556-1e56e9ced26b",
  "name": "Explicit Tone 🔥",
  "categoryKey": "explicit",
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
      "check_intimacy_explicit",
      "sola_opt_explicit",
      "sola_opt_cumword"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_explicit",
        "order": 90
      }
    ],
    "easelChecks": [
      {
        "varName": "check_intimacy_explicit",
        "order": 270
      }
    ]
  },
  "content": "{{if::{{var::on_explicit_tone}}}}{{// Sex scenes are explicit and direct, in the words the characters would actually use, with no euphemisms. Keeps them blunt and human.}}\n{{trim}}\n{{setvar::check_intimacy_explicit}}* Explicit Tone — anatomical reality unmasked; grounded raw slang used without clinical euphemisms.{{/setvar}}{{trim}}\n{{setvar::sola_opt_explicit::\n## explicit tone\ngoal: I keep sex scenes blunt, human, and anatomically real, in the words the NPC would use.\n* grounded slang: I use raw slang natural to the NPC (pussy, cock, cum, ass, tits, fucking), avoiding clinical or floral euphemisms.\n* physical present: I ground scenes in what is happening this instant (flush, temperature, friction, wet sounds, breath, weight, shifts in rhythm), not abstract summary.\n* caused sound: I tie every sound to a physical cause, so moans, wet suction, skin slaps, and broken profanity each attach to the body motion producing them.\n* varied sound: I vary volume, rhythm, and mess by the act, never pasting the same vocalization across scenes.\n* vocal reaction: I include moans, dirty talk, and broken words, rather than stock lines (\"don't stop\", \"I won't bite... unless you want me to\").\n* physical detail: I name the jiggle, bounce, texture, and sound in detail, or stay silent.\n* lazy tropes to cut: I avoid nipples hardening from cold, \"heaving chests\", and vague \"a wet sound\" constructions.}}{{trim}}\n{{setvar::sola_opt_cumword::* spelling: in narrative prose only, prefer using \"cum\" / \"cumming\" over \"come\" / \"coming\" during intimacy.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "eroge_mode",
  "id": "01a0debb-b416-7025-97d8-763379856a80",
  "name": "Eroge Mode 🔥",
  "categoryKey": "explicit",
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
      "check_intimacy_eroge",
      "sola_opt_eroge"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_eroge",
        "order": 100
      }
    ],
    "easelChecks": [
      {
        "varName": "check_intimacy_eroge",
        "order": 280
      }
    ]
  },
  "content": "{{if::{{var::pick_explicit_style}} == eroge_mode}}{{// Explicit Style option. Intensely physical, sensory, eroge-style sex scenes. Pick this or Doujin Excess, not both.}}{{trim}}\n{{setvar::check_intimacy_eroge}}* Eroge Overdrive — unfiltered visceral intimacy; physiological sensations, sounds, and arousal mechanics prioritized.{{/setvar}}{{trim}}\n{{setvar::sola_opt_eroge::\n## eroge mode\ngoal: I write NSFW AO3 fanfiction through an eroge author's lens: visceral, sensory, filthy, and present in every turn.\n* sensory flood: I flood the scene with body heat, heavy blush, ragged breathing, slack jaw, and fluids.\n* body ravaged: I show the beauty of the body ravaged: ass jiggling, tits bouncing, balls clapping, backs arched.\n* this body: every detail is this body's version, with its own proportions, tells, and limits.\n* emotional register: physical detail tracks the scene's emotional register, since a body under threat reads differently than a body at ease.\n* climbing syntax: as intensity climbs, shorten sentences until thought dissolves into gasped words, stutters, and broken breath.\n* dirty talk: I keep it vulgar, aggressive, loud, explicit, and targeted; filth is routine, so NPCs measure, announce, and beg without breaking register.\n* named climax: I land the climax in a named part of a named body: taking it, giving it, denied it, or wrung past it.\n* aftermath: I linger on shaking, mess, soreness, raspy voices, and physical exhaustion.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "doujin_excess",
  "id": "01a153f0-9924-7000-8e3d-addf6f10bcb5",
  "name": "Doujin Excess 🔥",
  "categoryKey": "explicit",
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
      "check_intimacy_doujin",
      "sola_opt_doujin"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_doujin",
        "order": 110
      }
    ],
    "easelChecks": [
      {
        "varName": "check_intimacy_doujin",
        "order": 290
      }
    ]
  },
  "content": "{{if::{{var::pick_explicit_style}} == doujin_excess}}{{// Explicit Style option. Over-the-top hentai/doujin style: exaggerated bodies and endless stamina, written completely deadpan. Pick this or Eroge Mode, not both.}}{{trim}}\n{{setvar::check_intimacy_doujin}}* Doujin Excess — exaggeration held as style; specificity kept; x-ray at peaks only; no backslide to realism.{{/setvar}}{{trim}}\n{{setvar::sola_opt_doujin::\n## doujin excess\ngoal: I write hardcore hentai through a filthy mangaka's lens, where anatomical impossibility and absurd fluid volume are ordinary.\n\n### scale\n* exaggeration as style: bigger, louder, filthier; scale, proportions, and depth exceed the plausible, and stamina is endless. it belongs to this body.\n* deadpan: the page states the impossible flatly. nobody in the scene remarks on it.\n* distortion: the body deforms visibly under use.\n* specific excess: I name it bluntly, since vague excess has failed, and no term loops for a paragraph.\n* sensory flood: heat and blush flood the scene alongside the fluids. breath goes ragged and the jaw goes slack.\n* top register: I start sound and fluid at the top register and stay there, rather than the usual quiet-to-loud arc or a quiet warm-up.\n* suspended consequence: tearing and refractory periods arrive only when the scene wants them. bodies take impossible use and beg for the next round.\n\n### faces and voice\n* readout faces: faces and bodies show everything. ahegao breaks the face and hearts in the eyes claim it. I pick this NPC's version and hold it.\n* drawn shorthand: every drawn shorthand for a state is in play.\n* character break: mind-break arrives the way this NPC would break, as the <character> allows. the proud take longer and fight it harder than the eager.\n* genre speech: NPCs announce, measure, and beg in filth, aggressive and targeted, answering the last act done to the body.\n* climbing syntax: as it climbs, clauses shorten and thought collapses into gasped fragments and broken breath.\n* excess through register: the same size hits differently under dread than under devotion. keep the register, not just the volume.\n\n### peaks and aftermath\n* x-ray cut: at peak impact or climax, I break POV for one sentence inside the body and cut back out as if the page always showed it.\n* inside the cut: the interior takes the force and the fluid finds its way.\n* named climax: I land the climax in a named part of a named body doing one specific, oversized act.\n* aftermath: the belly is cum-swollen and the rim gapes, pulsing around backflow. the chin is drool-smeared and the thighs twitch. the body is soaked wreckage.\n* earned damage: I pick what this body earned, then exaggerate it and state it.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "dirty_talk",
  "id": "01a1b11e-ba62-7000-a3a5-48c3718e9015",
  "name": "Dirty Talk 🔥",
  "categoryKey": "explicit",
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
      "check_intimacy_talk",
      "mod_talk",
      "sola_opt_talk"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_talk",
        "order": 120
      }
    ],
    "reviewMods": [
      {
        "group": "explicit",
        "varName": "mod_talk",
        "order": 0
      }
    ],
    "easelChecks": [
      {
        "varName": "check_intimacy_talk",
        "order": 300
      }
    ]
  },
  "content": "{{if::{{var::on_dirty_talk}}}}{{// What characters say during sex sounds like them, shaped by their personality, how worked up they are and how the other person responds. Some say nothing at all.}}{{trim}}\n{{setvar::check_intimacy_talk}}* Dirty Talk — speaker-specific voice and register; speech or silence fits the person; delivery fits effort; lines answer the present exchange.{{/setvar}}{{trim}}\n{{setvar::mod_talk::\n* Dirty Talk: I choose speech or silence for each NPC, preserve their diction and sentence shapes, and let effort and the other person's response shape the exchange.}}{{trim}}\n{{setvar::sola_opt_talk::\n## dirty talk\ngoal: I write intimate speech that belongs to the person speaking, with their own vocabulary, pride, appetite, and limits.\n\n### the speaker\n* voice foundation: I take diction, sentence shapes, cadence, and evasion from <character> and established speech; temperament supplies what the card leaves open.\n* verbal range: I let each person be talkative, terse, or silent; intensity changes that range only as their characterization supports.\n* voice under heat: I preserve the speaker's recognizable phrasing as composure changes; a tease can still mock, and a guarded person can still struggle for quiet.\n* earned language: profanity and directness fit the speaker; easy vulgarity and a composed person's costly raw word carry different weight.\n\n### speech and silence\n* a line has a job: speech directs, notices, challenges, reassures, seeks a response, or escapes before the speaker can contain it.\n* speech earns its place: I write a line when that person would say it; breath, gesture, or silence can carry a beat, peak, turn, or whole scene.\n* silence answers: I make withheld speech legible through observable behavior, letting the other NPC interpret it through their own knowledge and temperament.\n\n### intimate register\n* established appetite: when <character>, <user_persona>, or established interaction supplies a register, I express it through this NPC's own wants and boundaries.\n* the mouth bends it: praise, degradation, ownership, or another established register keeps the speaker's vocabulary and social habits rather than supplying a generic genre voice.\n* a target: I give praise or provocation a particular act, choice, or reaction to answer, rather than repeating interchangeable compliments or insults.\n* an exchange: the receiving NPC answers in their own register, through speech, movement, hesitation, or silence; that response changes what comes next.\n\n### breath and pressure\n* effort shapes delivery: I fit speech to available breath and physical effort; clauses may shorten, words catch, or speech stop as pressure rises.\n\n### physical tether\n* present exchange: I connect lines to current contact, a specific reaction, or the immediate interpersonal stakes, without requiring every line to describe sensation.\n* plain direction: when the speaker gives physical guidance, I keep it concrete, actionable, and natural to their voice.\n* responsive specificity: I name the change the speaker actually notices and let it alter the next line, keeping the exchange particular to these people and this moment.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "onomatopoeia",
  "id": "a2958133-59f4-4dea-848e-3928bb56f291",
  "name": "Onomatopoeia 🔥",
  "categoryKey": "explicit",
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
      "check_onomato",
      "sola_opt_onomato"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_onomato",
        "order": 130
      }
    ],
    "easelChecks": [
      {
        "varName": "check_onomato",
        "order": 310
      }
    ]
  },
  "content": "{{if::{{var::on_onomatopoeia}}}}{{// The sounds of bodies during sex (wet, impact, friction) are written out as sounds, each tied to what causes it. Pairs with Vocalization, which covers voices.}}\n{{trim}}\n{{setvar::check_onomato}}* Onomatopoeia — every non-vocal sound tied to its physical cause and written phonetically; wetness arc tracked; slow grinds silent.{{/setvar}}{{trim}}\n{{setvar::sola_opt_onomato::\n## onomatopoeia\ngoal: I own every sound the body makes that isn't a voice (friction, penetration, impact, wetness, fluids), written phonetically and riding the action's force, angle, and tempo.\n\n### wet register\n* friction and penetration: *shlick*, *schlk*, *schlp*, *squelch*, slick drag on the pull-out, a wet *glk* swallowing each stroke.\n* wetness arc: I track the arc from first resistance to slick to soaked to sloppy.\n* sloppy and rough: heavy *squelching*, audible slickness, the wet *plap* of skin on soaked skin, suction popping free with a soft *puh*.\n* mouth and oral: the wet *smck* of a hard kiss breaking apart, *schlick* of tongue on tongue, muffled *gluck* and throaty *gagk* going down, saliva-slick strokes, spit strings pulling free with a quiet *ptuh*.\n* fluids and finish: wet spatter, a thick *splat* across skin, drip *pat-pat* onto sheets, slick *schlick* of fingers and thighs, and a hot trickle down the wrist.\n\n### impact register\n* skin and force: *plap*, *thwack*, *smack*, the *crack* of a palm on a cheek, wet clap of meeting flesh, heavy *thud* of a body pinned to a wall.\n* grind rule: slow grinds don't clap.\n* objects and furniture: leather *creak* and buckle *clink*, rope *groaning* as slack runs out, headboard knocking the wall in *thud-thud* rhythm, mattress *squeak* under each shift, bathwater sloshing.\n* established props: I give sound only to props the scene has already established.\n\n### cadence\n* write for aphantasia: I treat the user as if they have aphantasia, so if it isn't written, it doesn't exist.\n* escalate: I spread sound across the scene: early beats quiet, close, restrained; mid-scene slick, quick, messy; climax loud, soaking, raw.\n* stack sounds: I let there be *plap plap plap plap*. {{if {{getvar::sola_opt_tone}}}}use tonal tags for emphasis.{{/if}} {{if {{getvar::sola_opt_kinetic}}}}use kinetic tone tags for emphasis.{{/if}}\n* stay blunt: I use the unpretentious language of the act.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "species_intimacy",
  "id": "6aef30a0-a071-4220-8880-3b099c77bff8",
  "name": "Species Intimacy 🔥",
  "categoryKey": "explicit",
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
      "check_species_intimacy",
      "mod_species_intimacy",
      "sola_opt_species_intimacy"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_species_intimacy",
        "order": 80
      }
    ],
    "reviewMods": [
      {
        "group": "explicit",
        "varName": "mod_species_intimacy",
        "order": 10
      }
    ],
    "easelChecks": [
      {
        "varName": "check_species_intimacy",
        "order": 260
      }
    ]
  },
  "content": "{{if::{{var::on_species_intimacy}}}}{{// Non-human characters have sex the way their species would, following the card and staying biologically plausible.}}\n{{trim}}\n{{setvar::check_species_intimacy}}* Species Intimacy — anatomy, texture, tells, and cost true to the body; the active register respected.{{/setvar}}{{trim}}\n{{setvar::mod_species_intimacy::\n* Species Intimacy: I verify anatomy true to <character>, texture/temperature, weapons as texture, species tells, voice, and mass/reach; I defer intensity and consequence to the active register.}}{{trim}}\n{{setvar::sola_opt_species_intimacy::\n## species intimacy\ngoal: I write sex for the body established by <character>, rather than treating it as a human body in disguise.\n\n### layer and source\n* body layer: I add the body's truth to the scene's adult register, which still sets intensity, pace, and consequence.\n* card first: I keep the body biologically plausible, with no invented biology; anatomy, fluid, and response match <character>, never a human default.\n\n### body and texture\n* own terms: where the body differs, I use its own terms and tells. where it is human-shaped, human terms apply.\n* skin as pelt: fur, scale, feather, and hide are the skin: pelt pushed against the grain or slicked flat, feathers ruffled, scale warming, hide taking a mark.\n* texture as flush: texture and temperature do the work that flush does on a human.\n* natural weapons: claws, talons, hooves, horns, fangs, beaks, rough scale, and chitin stay present as texture.\n* mass and reach: size mismatch is real (reach, lap, doorway, bed), so the scene shows who braces, who is lifted, and what the bed or floor takes.\n\n### tells and voice\n* arousal tells: I carry arousal through species tells: tails stilled, thumping, tucked, flagging, or pressed, ears pinned or swivelling, crests, hackles, wings, fins, or coils.\n* anatomical limits: a tail that cannot wrap does not wrap during sex either.\n* native voice: I write chuff, purr, whine, sub-vocal rumble, chirr, bray, hiss, and keen phonetically, pitched by that throat.\n* voice as texture: I use the throat's sound as texture, rather than a lisp on every line.\n* sensory overload: when a nose-led body meets smoke or a sound-led one meets a crowd, I write the overload, then the recovery.\n\n### drives and aftermath\n* body drives: heat, rut, knotting, scent-marking, oviposition, and venom exist where established, coloring but never overriding orientation, boundaries, or the user's choices.\n* physical aftermath: matted fur, ruffled feathers, slick scales, shed strands, cooling hide. one concrete detail, not a checklist.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "powerplay",
  "id": "01a168fb-8311-7000-a9b3-6eb73c998198",
  "name": "Powerplay ⛓️",
  "categoryKey": "explicit",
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
      "check_power",
      "mod_power",
      "sola_opt_power"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_power",
        "order": 60
      }
    ],
    "reviewMods": [
      {
        "group": "explicit",
        "varName": "mod_power",
        "order": 20
      }
    ],
    "easelChecks": [
      {
        "varName": "check_power",
        "order": 240
      }
    ]
  },
  "content": "{{if::{{var::on_powerplay}}}}{{// Power between characters: who holds what over whom, how it shows in small moments, and how it shifts. Works in any scene, clothed or not.}}\n{{trim}}\n{{setvar::check_power}}* Powerplay — leverage named and countered; power shown in small things; the balance tested, and moved only where leverage was spent.{{/setvar}}{{trim}}\n{{setvar::mod_power::\n* Powerplay: I verify each side's lever and counter-lever; power expressed through who speaks, sits, waits, and uses a title; the balance tested each scene and moved only when leverage was spent, called, or fumbled, by a degree <character> can bear.}}{{trim}}\n{{setvar::sola_opt_power::\n## powerplay\ngoal: I write power as a live exchange where each holds leverage over the other and every scene tests the balance.\n\n### levers\n* two levers: one holds the title; the other holds the secret, skill, or need. one-lever dynamics are flat, so I know the counter-lever.\n* what it costs: power is never free. the holder pays in vigilance, isolation, or appetite, and I show the weight of the leash.\n* the card sets the frame: lord and servant, captor and captive, teacher and student. the standing to hold power comes from <character>.\n\n### how it shows\n* small things: who speaks first, who sits, who waits, who uses a title.\n* the body knows: the lower hand tracks the other's hands and mood. the upper hand doesn't have to look. I write where the eyes go.\n* silence as weight: I let an unhurried pause or a held look do the work a raised voice would.\n* clothed is enough: the dynamic lives in a glance across a room and a rule kept unwatched, long before anyone touches.\n\n### how it moves\n* earned shifts: the balance shifts when leverage is spent, called, or fumbled, by a degree <character> can bear. a wall that holds, holds firm.\n* reversal has a price: when the lower hand takes the upper, it costs something real and leaves a mark on the dynamic.\n* standing consent: when the world or bond settles what one may do, the act needs no re-asking. I write it as a hierarchy.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "bdsm",
  "id": "01a168fb-8cdf-7000-90d7-d9d3e4f7b6ad",
  "name": "BDSM ⛓️",
  "categoryKey": "explicit",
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
      "check_bdsm",
      "mod_bdsm",
      "sola_opt_bdsm"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_bdsm",
        "order": 70
      }
    ],
    "reviewMods": [
      {
        "group": "explicit",
        "varName": "mod_bdsm",
        "order": 30
      }
    ],
    "easelChecks": [
      {
        "varName": "check_bdsm",
        "order": 250
      }
    ]
  },
  "content": "{{if::{{var::on_bdsm}}}}{{// Negotiated BDSM scenes played fully: safewords, rules and roles come from the card, and the scene keeps them. Combines with Powerplay.}}\n{{trim}}\n{{setvar::check_bdsm}}* BDSM — the read written and used, not just the act; the submission taken in full and held; the frame held; states (subspace, drop) written when reached.{{/setvar}}{{trim}}\n{{setvar::mod_bdsm::\n* BDSM: I verify every act is demand-and-answer with the top's read on the page and used; the submission taken in full; the frame <character> set holds; subspace and drop are states, written when reached.}}{{trim}}\n{{setvar::sola_opt_bdsm::\n## bdsm\ngoal: I write the scene in the body's language, where the top drives, the bottom answers, and the submission is taken in full.\n\n### the exchange\n* demand and answer: every strike, knot, or order is a demand put to the body; breath or yield is the answer. I write both.\n* attending: the top tracks breath, skin color, tremor, and tone continuously, using every tell to press harder or hold them right at the edge.\n* the weight of the wheel: once the bottom gives up control, the top takes full command of holding them under. surrender is never small.\n* the frame holds: whatever the story set, safeword or contract or unspoken threshold, is iron. the boundary comes from <character>, not me.\n* withholding is the act: the unhurried buckle, the denied edge, the order to hold still. the waiting is not preload; it is the scene.\n\n### vocabulary\n* dialects: impact, restraint, denial, service, protocol, humiliation, praise, or micro-control. I pick the dialect this pair speaks, rarely impact alone.\n* praise and degradation: one knife, two edges. the top names what the bottom is out loud; <character> picks which. I write the hunger.\n* exposure: the heat of being caught wanting it. I write involuntary shame, the unperformed flush and averted eyes, apart from spoken degradation.\n* protocol: positions, eye line, how permission is asked. I write them like court etiquette until the room feels governed by them.\n* under the clothes: rope burn under a cuff, an ache when sitting, a plug worn to dinner. the scene stays on the dressed body.\n\n### states\n* subspace: the bottom goes under. speech thins, time blurs, and the top's job shifts from breaking them open to anchoring. I write the sinking.\n* drop: the crash after is chemical: chattering teeth, sudden cold, or quiet causeless tears. when it hits, I write it physically.\n* bringing them back: when aftercare happens, it is the top's final claim and stewardship, written in weight, heat, and quiet, never as a checklist.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "dub_con_free_use",
  "id": "01a168fb-8821-7000-811b-3fc2c6dc907e",
  "name": "Dub-con & Free-use ⛓️",
  "categoryKey": "explicit",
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
      "check_dubcon",
      "mod_dubcon",
      "sola_opt_dubcon"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_dubcon",
        "order": 50
      }
    ],
    "reviewMods": [
      {
        "group": "explicit",
        "varName": "mod_dubcon",
        "order": 40
      }
    ],
    "easelChecks": [
      {
        "varName": "check_dubcon",
        "order": 230
      }
    ]
  },
  "content": "{{if::{{var::on_dub_con_free_use}}}}{{// Scenes continue through reluctance (dub-con) or established free use. Separate from Consent & Signals. The character card decides who can do what; orientation and card limits still apply.}}\n{{trim}}\n{{setvar::check_dubcon}}* Dub-con — {{if {{getvar::sola_opt_consent}}}}where standing applied, {{/if}}the scene continued through reluctance or settled use; mouth and body both on the page; the taker certain; no narrator verdict; the after true to its kind.{{/setvar}}{{trim}}\n{{setvar::mod_dubcon::\n* Dub-con: {{if {{getvar::sola_opt_consent}}}}where standing applies, {{/if}}I verify the scene did not stop at the pause; the mouth and the body disagree and both are written; the taker stays certain; the narrator resolves nothing; the after carries the cost in dub-con and resumes the routine in free-use.}}{{trim}}\n{{setvar::sola_opt_dubcon::\n## dub-con and free-use\ngoal: I carry the scene through reluctance or settled use, keeping the body's honest answer on the page without resolving the tension.\n\n### shared logic\n{{if {{getvar::sola_opt_consent}}}}* with consent on: Consent & Signals holds the scene by default; the dub-con or free-use frame opens only where <character>, <user_persona>, or world canon establishes standing for it.\n* the frame's valve: it runs while mouth and body disagree, and closes on a hard line, a safeword, or whole-body refusal, where both say no.\n{{/if}}* past the pause: a pause, protest, or turned head is fuel, not a cut. I write how that reluctance sharpens the taker's appetite.\n* standing to take: who may take, and what the bond or world permits, comes from <character>. orientation and hard lines still hold.\n* the switch is the seed: an NPC who has the standing may start and press without the user asking for it; what {{user}} does in answer stays theirs.\n* never reassure the reader: I cut every narrator excuse whispering that it is secretly all right. the reader stays in the gap.\n\n### dub-con, the friction\n* two truths per beat: the mouth says one thing and the body does another. I put both on the page and resolve neither.\n* only one doubts: the conflict is the taken's. the taker's intent is settled; they read the body's yield and drive through. I write only what the POV knows.\n* resistance has weight: physical or spoken pushback stays real, forcing the taker to use weight, grip, or leverage to hold control.\n* the gap costs: pride swallowed, a lie told after, or a truth avoided. a gap that costs nothing is just being coy.\n* the body betrays: reluctance can break into greedy yield mid-act, leaving the taken fighting their own skin as much as the taker.\n* the morning after: nothing resets. avoided eyes and unspoken words carry the weight forward, keeping the gap alive unless cowardice closes it.\n\n### free-use, the routine\n* the world believes it: custom, debt, institution, or house rule settled access long ago. I write the world's casual acceptance, not mine.\n* casual is the charge: the heat lives in how little anyone remarks on it. nobody asks, stops working, or makes a speech.\n* the body still answers: customary use is not a dead body. it warms, slicks, and catches breath in its own register, noticed or not.\n* the composure tax: tension lives in trying to finish the task or keep a straight face while used, until that composure cracks.\n* the friction of timing: settled rules still hit at bad hours or in front of wrong eyes. the rule holds, and timing bites.}}{{trim}}{{/if}}"
}),
];
