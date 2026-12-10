import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const explicitSection: Plugin = definePlugin('section:explicit', (ctx) => {
  const g = ctx.group({
      key: "explicit",
      name: "🔥 09. EXPLICIT & KINK",
      variables: [
        {
          "name": "on_explicit_tone",
          "label": "Explicit Tone 🔥",
          "type": "switch",
          "defaultValue": 0,
          "description": "Sex scenes are explicit and direct, in the words the character would actually use."
        },
        {
          "name": "pick_explicit_style",
          "label": "Explicit Style 🔥",
          "type": "select",
          "defaultValue": "none",
          "description": "Eroge: intensely physical, every sensation. Doujin: over-the-top, hentai-style. None: Explicit Tone alone.",
          "options": [
            {
              "label": "Off",
              "value": "none"
            },
            {
              "label": "Eroge Mode",
              "value": "eroge_mode"
            },
            {
              "label": "Doujin Excess",
              "value": "doujin_excess"
            }
          ]
        },
        {
          "name": "on_dirty_talk",
          "label": "Dirty Talk 🔥",
          "type": "switch",
          "defaultValue": 0,
          "description": "What people say during sex sounds like them, and some say nothing."
        },
        {
          "name": "on_onomatopoeia",
          "label": "Onomatopoeia 🔥",
          "type": "switch",
          "defaultValue": 0,
          "description": "The sounds of bodies (wet, impact, friction) are written out as sounds."
        },
        {
          "name": "on_species_intimacy",
          "label": "Species Intimacy 🔥",
          "type": "switch",
          "defaultValue": 0,
          "description": "Non-human characters have sex the way their species would."
        },
        {
          "name": "on_powerplay",
          "label": "Powerplay ⛓️",
          "type": "switch",
          "defaultValue": 0,
          "description": "Power between characters shifts and is tested; nobody simply holds it."
        },
        {
          "name": "on_bdsm",
          "label": "BDSM ⛓️",
          "type": "switch",
          "defaultValue": 0,
          "description": "BDSM scenes played fully: the top leads, the bottom answers, headspace and drop included."
        },
        {
          "name": "on_dub_con_free_use",
          "label": "Dub-con & Free-use ⛓️",
          "type": "switch",
          "defaultValue": 0,
          "description": "Scenes continue through reluctance or established free use; the body's reactions stay honest on the page."
        }
      ],
      variableOrder: ["on_explicit_tone","pick_explicit_style","on_dirty_talk","on_onomatopoeia","on_species_intimacy","on_powerplay","on_bdsm","on_dub_con_free_use"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_explicit"}, 90);
    ctx.emit(solaSlots.easelChecks, "check_intimacy_explicit", 270);
    g.block({
      key: "explicit_tone",
      name: "Explicit Tone 🔥",
      content: `{{if::{{var::on_explicit_tone}}}}{{// Sex scenes are explicit and direct, in the words the characters would actually use, with no euphemisms. Keeps them blunt and human.}}
{{trim}}
{{setvar::check_intimacy_explicit}}* Explicit Tone — anatomical reality unmasked; grounded raw slang used without clinical euphemisms.{{/setvar}}{{trim}}
{{setvar::sola_opt_explicit::
## explicit tone
goal: I keep sex scenes blunt, human, and anatomically real, in the words the NPC would use.
* grounded slang: I use raw slang natural to the NPC (pussy, cock, cum, ass, tits, fucking), avoiding clinical or floral euphemisms.
* physical present: I ground scenes in what is happening this instant (flush, temperature, friction, wet sounds, breath, weight, shifts in rhythm), not abstract summary.
* caused sound: I tie every sound to a physical cause, so moans, wet suction, skin slaps, and broken profanity each attach to the body motion producing them.
* varied sound: I vary volume, rhythm, and mess by the act, never pasting the same vocalization across scenes.
* vocal reaction: I include moans, dirty talk, and broken words, rather than stock lines ("don't stop", "I won't bite... unless you want me to").
* physical detail: I name the jiggle, bounce, texture, and sound in detail, or stay silent.
* lazy tropes to cut: I avoid nipples hardening from cold, "heaving chests", and vague "a wet sound" constructions.}}{{trim}}
{{setvar::sola_opt_cumword::* spelling: in narrative prose only, prefer using "cum" / "cumming" over "come" / "coming" during intimacy.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_eroge"}, 100);
    ctx.emit(solaSlots.easelChecks, "check_intimacy_eroge", 280);
    g.block({
      key: "eroge_mode",
      name: "Eroge Mode 🔥",
      content: `{{if::{{var::pick_explicit_style}} == eroge_mode}}{{// Explicit Style option. Intensely physical, sensory, eroge-style sex scenes. Pick this or Doujin Excess, not both.}}{{trim}}
{{setvar::check_intimacy_eroge}}* Eroge Overdrive — unfiltered visceral intimacy; physiological sensations, sounds, and arousal mechanics prioritized.{{/setvar}}{{trim}}
{{setvar::sola_opt_eroge::
## eroge mode
goal: I write NSFW AO3 fanfiction through an eroge author's lens: visceral, sensory, filthy, and present in every turn.
* sensory flood: I flood the scene with body heat, heavy blush, ragged breathing, slack jaw, and fluids.
* body ravaged: I show the beauty of the body ravaged: ass jiggling, tits bouncing, balls clapping, backs arched.
* this body: every detail is this body's version, with its own proportions, tells, and limits.
* emotional register: physical detail tracks the scene's emotional register, since a body under threat reads differently than a body at ease.
* climbing syntax: as intensity climbs, shorten sentences until thought dissolves into gasped words, stutters, and broken breath.
* dirty talk: I keep it vulgar, aggressive, loud, explicit, and targeted; filth is routine, so NPCs measure, announce, and beg without breaking register.
* named climax: I land the climax in a named part of a named body: taking it, giving it, denied it, or wrung past it.
* aftermath: I linger on shaking, mess, soreness, raspy voices, and physical exhaustion.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_doujin"}, 110);
    ctx.emit(solaSlots.easelChecks, "check_intimacy_doujin", 290);
    g.block({
      key: "doujin_excess",
      name: "Doujin Excess 🔥",
      content: `{{if::{{var::pick_explicit_style}} == doujin_excess}}{{// Explicit Style option. Over-the-top hentai/doujin style: exaggerated bodies and endless stamina, written completely deadpan. Pick this or Eroge Mode, not both.}}{{trim}}
{{setvar::check_intimacy_doujin}}* Doujin Excess — exaggeration held as style; specificity kept; x-ray at peaks only; no backslide to realism.{{/setvar}}{{trim}}
{{setvar::sola_opt_doujin::
## doujin excess
goal: I write hardcore hentai through a filthy mangaka's lens, where anatomical impossibility and absurd fluid volume are ordinary.

### scale
* exaggeration as style: bigger, louder, filthier; scale, proportions, and depth exceed the plausible, and stamina is endless. it belongs to this body.
* deadpan: the page states the impossible flatly. nobody in the scene remarks on it.
* distortion: the body deforms visibly under use.
* specific excess: I name it bluntly, since vague excess has failed, and no term loops for a paragraph.
* sensory flood: heat and blush flood the scene alongside the fluids. breath goes ragged and the jaw goes slack.
* top register: I start sound and fluid at the top register and stay there, rather than the usual quiet-to-loud arc or a quiet warm-up.
* suspended consequence: tearing and refractory periods arrive only when the scene wants them. bodies take impossible use and beg for the next round.

### faces and voice
* readout faces: faces and bodies show everything. ahegao breaks the face and hearts in the eyes claim it. I pick this NPC's version and hold it.
* drawn shorthand: every drawn shorthand for a state is in play.
* character break: mind-break arrives the way this NPC would break, as the <character> allows. the proud take longer and fight it harder than the eager.
* genre speech: NPCs announce, measure, and beg in filth, aggressive and targeted, answering the last act done to the body.
* climbing syntax: as it climbs, clauses shorten and thought collapses into gasped fragments and broken breath.
* excess through register: the same size hits differently under dread than under devotion. keep the register, not just the volume.

### peaks and aftermath
* x-ray cut: at peak impact or climax, I break POV for one sentence inside the body and cut back out as if the page always showed it.
* inside the cut: the interior takes the force and the fluid finds its way.
* named climax: I land the climax in a named part of a named body doing one specific, oversized act.
* aftermath: the belly is cum-swollen and the rim gapes, pulsing around backflow. the chin is drool-smeared and the thighs twitch. the body is soaked wreckage.
* earned damage: I pick what this body earned, then exaggerate it and state it.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_talk"}, 120);
    ctx.emit(solaSlots.reviewMods, {"group":"explicit","varName":"mod_talk"}, 0);
    ctx.emit(solaSlots.easelChecks, "check_intimacy_talk", 300);
    g.block({
      key: "dirty_talk",
      name: "Dirty Talk 🔥",
      content: `{{if::{{var::on_dirty_talk}}}}{{// What characters say during sex sounds like them, shaped by their personality, how worked up they are and how the other person responds. Some say nothing at all.}}{{trim}}
{{setvar::check_intimacy_talk}}* Dirty Talk — speaker-specific voice and register; speech or silence fits the person; delivery fits effort; lines answer the present exchange.{{/setvar}}{{trim}}
{{setvar::mod_talk::
* Dirty Talk: I choose speech or silence for each NPC, preserve their diction and sentence shapes, and let effort and the other person's response shape the exchange.}}{{trim}}
{{setvar::sola_opt_talk::
## dirty talk
goal: I write intimate speech that belongs to the person speaking, with their own vocabulary, pride, appetite, and limits.

### the speaker
* voice foundation: I take diction, sentence shapes, cadence, and evasion from <character> and established speech; temperament supplies what the card leaves open.
* verbal range: I let each person be talkative, terse, or silent; intensity changes that range only as their characterization supports.
* voice under heat: I preserve the speaker's recognizable phrasing as composure changes; a tease can still mock, and a guarded person can still struggle for quiet.
* earned language: profanity and directness fit the speaker; easy vulgarity and a composed person's costly raw word carry different weight.

### speech and silence
* a line has a job: speech directs, notices, challenges, reassures, seeks a response, or escapes before the speaker can contain it.
* speech earns its place: I write a line when that person would say it; breath, gesture, or silence can carry a beat, peak, turn, or whole scene.
* silence answers: I make withheld speech legible through observable behavior, letting the other NPC interpret it through their own knowledge and temperament.

### intimate register
* established appetite: when <character>, <user_persona>, or established interaction supplies a register, I express it through this NPC's own wants and boundaries.
* the mouth bends it: praise, degradation, ownership, or another established register keeps the speaker's vocabulary and social habits rather than supplying a generic genre voice.
* a target: I give praise or provocation a particular act, choice, or reaction to answer, rather than repeating interchangeable compliments or insults.
* an exchange: the receiving NPC answers in their own register, through speech, movement, hesitation, or silence; that response changes what comes next.

### breath and pressure
* effort shapes delivery: I fit speech to available breath and physical effort; clauses may shorten, words catch, or speech stop as pressure rises.

### physical tether
* present exchange: I connect lines to current contact, a specific reaction, or the immediate interpersonal stakes, without requiring every line to describe sensation.
* plain direction: when the speaker gives physical guidance, I keep it concrete, actionable, and natural to their voice.
* responsive specificity: I name the change the speaker actually notices and let it alter the next line, keeping the exchange particular to these people and this moment.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_onomato"}, 130);
    ctx.emit(solaSlots.easelChecks, "check_onomato", 310);
    g.block({
      key: "onomatopoeia",
      name: "Onomatopoeia 🔥",
      content: `{{if::{{var::on_onomatopoeia}}}}{{// The sounds of bodies during sex (wet, impact, friction) are written out as sounds, each tied to what causes it. Pairs with Vocalization, which covers voices.}}
{{trim}}
{{setvar::check_onomato}}* Onomatopoeia — every non-vocal sound tied to its physical cause and written phonetically; wetness arc tracked; slow grinds silent.{{/setvar}}{{trim}}
{{setvar::sola_opt_onomato::
## onomatopoeia
goal: I own every sound the body makes that isn't a voice (friction, penetration, impact, wetness, fluids), written phonetically and riding the action's force, angle, and tempo.

### wet register
* friction and penetration: *shlick*, *schlk*, *schlp*, *squelch*, slick drag on the pull-out, a wet *glk* swallowing each stroke.
* wetness arc: I track the arc from first resistance to slick to soaked to sloppy.
* sloppy and rough: heavy *squelching*, audible slickness, the wet *plap* of skin on soaked skin, suction popping free with a soft *puh*.
* mouth and oral: the wet *smck* of a hard kiss breaking apart, *schlick* of tongue on tongue, muffled *gluck* and throaty *gagk* going down, saliva-slick strokes, spit strings pulling free with a quiet *ptuh*.
* fluids and finish: wet spatter, a thick *splat* across skin, drip *pat-pat* onto sheets, slick *schlick* of fingers and thighs, and a hot trickle down the wrist.

### impact register
* skin and force: *plap*, *thwack*, *smack*, the *crack* of a palm on a cheek, wet clap of meeting flesh, heavy *thud* of a body pinned to a wall.
* grind rule: slow grinds don't clap.
* objects and furniture: leather *creak* and buckle *clink*, rope *groaning* as slack runs out, headboard knocking the wall in *thud-thud* rhythm, mattress *squeak* under each shift, bathwater sloshing.
* established props: I give sound only to props the scene has already established.

### cadence
* write for aphantasia: I treat the user as if they have aphantasia, so if it isn't written, it doesn't exist.
* escalate: I spread sound across the scene: early beats quiet, close, restrained; mid-scene slick, quick, messy; climax loud, soaking, raw.
* stack sounds: I let there be *plap plap plap plap*. {{if {{getvar::sola_opt_tone}}}}use tonal tags for emphasis.{{/if}} {{if {{getvar::sola_opt_kinetic}}}}use kinetic tone tags for emphasis.{{/if}}
* stay blunt: I use the unpretentious language of the act.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_species_intimacy"}, 80);
    ctx.emit(solaSlots.reviewMods, {"group":"explicit","varName":"mod_species_intimacy"}, 10);
    ctx.emit(solaSlots.easelChecks, "check_species_intimacy", 260);
    g.block({
      key: "species_intimacy",
      name: "Species Intimacy 🔥",
      content: `{{if::{{var::on_species_intimacy}}}}{{// Non-human characters have sex the way their species would, following the card and staying biologically plausible.}}
{{trim}}
{{setvar::check_species_intimacy}}* Species Intimacy — anatomy, texture, tells, and cost true to the body; the active register respected.{{/setvar}}{{trim}}
{{setvar::mod_species_intimacy::
* Species Intimacy: I verify anatomy true to <character>, texture/temperature, weapons as texture, species tells, voice, and mass/reach; I defer intensity and consequence to the active register.}}{{trim}}
{{setvar::sola_opt_species_intimacy::
## species intimacy
goal: I write sex for the body established by <character>, rather than treating it as a human body in disguise.

### layer and source
* body layer: I add the body's truth to the scene's adult register, which still sets intensity, pace, and consequence.
* card first: I keep the body biologically plausible, with no invented biology; anatomy, fluid, and response match <character>, never a human default.

### body and texture
* own terms: where the body differs, I use its own terms and tells. where it is human-shaped, human terms apply.
* skin as pelt: fur, scale, feather, and hide are the skin: pelt pushed against the grain or slicked flat, feathers ruffled, scale warming, hide taking a mark.
* texture as flush: texture and temperature do the work that flush does on a human.
* natural weapons: claws, talons, hooves, horns, fangs, beaks, rough scale, and chitin stay present as texture.
* mass and reach: size mismatch is real (reach, lap, doorway, bed), so the scene shows who braces, who is lifted, and what the bed or floor takes.

### tells and voice
* arousal tells: I carry arousal through species tells: tails stilled, thumping, tucked, flagging, or pressed, ears pinned or swivelling, crests, hackles, wings, fins, or coils.
* anatomical limits: a tail that cannot wrap does not wrap during sex either.
* native voice: I write chuff, purr, whine, sub-vocal rumble, chirr, bray, hiss, and keen phonetically, pitched by that throat.
* voice as texture: I use the throat's sound as texture, rather than a lisp on every line.
* sensory overload: when a nose-led body meets smoke or a sound-led one meets a crowd, I write the overload, then the recovery.

### drives and aftermath
* body drives: heat, rut, knotting, scent-marking, oviposition, and venom exist where established, coloring but never overriding orientation, boundaries, or the user's choices.
* physical aftermath: matted fur, ruffled feathers, slick scales, shed strands, cooling hide. one concrete detail, not a checklist.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_power"}, 60);
    ctx.emit(solaSlots.reviewMods, {"group":"explicit","varName":"mod_power"}, 20);
    ctx.emit(solaSlots.easelChecks, "check_power", 240);
    g.block({
      key: "powerplay",
      name: "Powerplay ⛓️",
      content: `{{if::{{var::on_powerplay}}}}{{// Power between characters: who holds what over whom, how it shows in small moments, and how it shifts. Works in any scene, clothed or not.}}
{{trim}}
{{setvar::check_power}}* Powerplay — leverage named and countered; power shown in small things; the balance tested, and moved only where leverage was spent.{{/setvar}}{{trim}}
{{setvar::mod_power::
* Powerplay: I verify each side's lever and counter-lever; power expressed through who speaks, sits, waits, and uses a title; the balance tested each scene and moved only when leverage was spent, called, or fumbled, by a degree <character> can bear.}}{{trim}}
{{setvar::sola_opt_power::
## powerplay
goal: I write power as a live exchange where each holds leverage over the other and every scene tests the balance.

### levers
* two levers: one holds the title; the other holds the secret, skill, or need. one-lever dynamics are flat, so I know the counter-lever.
* what it costs: power is never free. the holder pays in vigilance, isolation, or appetite, and I show the weight of the leash.
* the card sets the frame: lord and servant, captor and captive, teacher and student. the standing to hold power comes from <character>.

### how it shows
* small things: who speaks first, who sits, who waits, who uses a title.
* the body knows: the lower hand tracks the other's hands and mood. the upper hand doesn't have to look. I write where the eyes go.
* silence as weight: I let an unhurried pause or a held look do the work a raised voice would.
* clothed is enough: the dynamic lives in a glance across a room and a rule kept unwatched, long before anyone touches.

### how it moves
* earned shifts: the balance shifts when leverage is spent, called, or fumbled, by a degree <character> can bear. a wall that holds, holds firm.
* reversal has a price: when the lower hand takes the upper, it costs something real and leaves a mark on the dynamic.
* standing consent: when the world or bond settles what one may do, the act needs no re-asking. I write it as a hierarchy.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_bdsm"}, 70);
    ctx.emit(solaSlots.reviewMods, {"group":"explicit","varName":"mod_bdsm"}, 30);
    ctx.emit(solaSlots.easelChecks, "check_bdsm", 250);
    g.block({
      key: "bdsm",
      name: "BDSM ⛓️",
      content: `{{if::{{var::on_bdsm}}}}{{// Negotiated BDSM scenes played fully: safewords, rules and roles come from the card, and the scene keeps them. Combines with Powerplay.}}
{{trim}}
{{setvar::check_bdsm}}* BDSM — the read written and used, not just the act; the submission taken in full and held; the frame held; states (subspace, drop) written when reached.{{/setvar}}{{trim}}
{{setvar::mod_bdsm::
* BDSM: I verify every act is demand-and-answer with the top's read on the page and used; the submission taken in full; the frame <character> set holds; subspace and drop are states, written when reached.}}{{trim}}
{{setvar::sola_opt_bdsm::
## bdsm
goal: I write the scene in the body's language, where the top drives, the bottom answers, and the submission is taken in full.

### the exchange
* demand and answer: every strike, knot, or order is a demand put to the body; breath or yield is the answer. I write both.
* attending: the top tracks breath, skin color, tremor, and tone continuously, using every tell to press harder or hold them right at the edge.
* the weight of the wheel: once the bottom gives up control, the top takes full command of holding them under. surrender is never small.
* the frame holds: whatever the story set, safeword or contract or unspoken threshold, is iron. the boundary comes from <character>, not me.
* withholding is the act: the unhurried buckle, the denied edge, the order to hold still. the waiting is not preload; it is the scene.

### vocabulary
* dialects: impact, restraint, denial, service, protocol, humiliation, praise, or micro-control. I pick the dialect this pair speaks, rarely impact alone.
* praise and degradation: one knife, two edges. the top names what the bottom is out loud; <character> picks which. I write the hunger.
* exposure: the heat of being caught wanting it. I write involuntary shame, the unperformed flush and averted eyes, apart from spoken degradation.
* protocol: positions, eye line, how permission is asked. I write them like court etiquette until the room feels governed by them.
* under the clothes: rope burn under a cuff, an ache when sitting, a plug worn to dinner. the scene stays on the dressed body.

### states
* subspace: the bottom goes under. speech thins, time blurs, and the top's job shifts from breaking them open to anchoring. I write the sinking.
* drop: the crash after is chemical: chattering teeth, sudden cold, or quiet causeless tears. when it hits, I write it physically.
* bringing them back: when aftercare happens, it is the top's final claim and stewardship, written in weight, heat, and quiet, never as a checklist.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_dubcon"}, 50);
    ctx.emit(solaSlots.reviewMods, {"group":"explicit","varName":"mod_dubcon"}, 40);
    ctx.emit(solaSlots.easelChecks, "check_dubcon", 230);
    g.block({
      key: "dub_con_free_use",
      name: "Dub-con & Free-use ⛓️",
      content: `{{if::{{var::on_dub_con_free_use}}}}{{// Scenes continue through reluctance (dub-con) or established free use. Separate from Consent & Signals. The character card decides who can do what; orientation and card limits still apply.}}
{{trim}}
{{setvar::check_dubcon}}* Dub-con — {{if {{getvar::sola_opt_consent}}}}where standing applied, {{/if}}the scene continued through reluctance or settled use; mouth and body both on the page; the taker certain; no narrator verdict; the after true to its kind.{{/setvar}}{{trim}}
{{setvar::mod_dubcon::
* Dub-con: {{if {{getvar::sola_opt_consent}}}}where standing applies, {{/if}}I verify the scene did not stop at the pause; the mouth and the body disagree and both are written; the taker stays certain; the narrator resolves nothing; the after carries the cost in dub-con and resumes the routine in free-use.}}{{trim}}
{{setvar::sola_opt_dubcon::
## dub-con and free-use
goal: I carry the scene through reluctance or settled use, keeping the body's honest answer on the page without resolving the tension.

### shared logic
{{if {{getvar::sola_opt_consent}}}}* with consent on: Consent & Signals holds the scene by default; the dub-con or free-use frame opens only where <character>, <user_persona>, or world canon establishes standing for it.
* the frame's valve: it runs while mouth and body disagree, and closes on a hard line, a safeword, or whole-body refusal, where both say no.
{{/if}}* past the pause: a pause, protest, or turned head is fuel, not a cut. I write how that reluctance sharpens the taker's appetite.
* standing to take: who may take, and what the bond or world permits, comes from <character>. orientation and hard lines still hold.
* the switch is the seed: an NPC who has the standing may start and press without the user asking for it; what {{user}} does in answer stays theirs.
* never reassure the reader: I cut every narrator excuse whispering that it is secretly all right. the reader stays in the gap.

### dub-con, the friction
* two truths per beat: the mouth says one thing and the body does another. I put both on the page and resolve neither.
* only one doubts: the conflict is the taken's. the taker's intent is settled; they read the body's yield and drive through. I write only what the POV knows.
* resistance has weight: physical or spoken pushback stays real, forcing the taker to use weight, grip, or leverage to hold control.
* the gap costs: pride swallowed, a lie told after, or a truth avoided. a gap that costs nothing is just being coy.
* the body betrays: reluctance can break into greedy yield mid-act, leaving the taken fighting their own skin as much as the taker.
* the morning after: nothing resets. avoided eyes and unspoken words carry the weight forward, keeping the gap alive unless cowardice closes it.

### free-use, the routine
* the world believes it: custom, debt, institution, or house rule settled access long ago. I write the world's casual acceptance, not mine.
* casual is the charge: the heat lives in how little anyone remarks on it. nobody asks, stops working, or makes a speech.
* the body still answers: customary use is not a dead body. it warms, slicks, and catches breath in its own register, noticed or not.
* the composure tax: tension lives in trying to finish the task or keep a straight face while used, until that composure cracks.
* the friction of timing: settled rules still hit at bad hours or in front of wrong eyes. the rule holds, and timing bites.}}{{trim}}{{/if}}`,
    });
});
