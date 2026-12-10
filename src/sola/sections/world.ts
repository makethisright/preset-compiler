import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const worldSection: Plugin = definePlugin('section:world', (ctx) => {
  const g = ctx.group({
      key: "world",
      name: "🌍 04. WORLD & ACTION",
      variables: [
        {
          "name": "pick_balance",
          "label": "Tone Balancer ⚖️",
          "type": "select",
          "defaultValue": "none",
          "description": "Anti-Softening: characters stay hard when they should, no sudden niceness. Anti-Cruelty: characters stay capable of warmth. None: neither nudge.",
          "options": [
            {
              "label": "None",
              "value": "none"
            },
            {
              "label": "Anti-Softening",
              "value": "anti_softening"
            },
            {
              "label": "Anti-Cruelty",
              "value": "anti_cruelty"
            }
          ]
        },
        {
          "name": "on_dynamic_world",
          "label": "Dynamic World ⚙️",
          "type": "switch",
          "defaultValue": 1,
          "description": "The world remembers: a broken door stays broken, a wound keeps hurting, consequences pile up."
        },
        {
          "name": "on_fandom_canon_consistency",
          "label": "Fandom Canon Consistency 🏛️",
          "type": "switch",
          "defaultValue": 0,
          "description": "For fandom stories: characters and events stay true to the source material, with room to invent around it."
        },
        {
          "name": "on_world_weaving",
          "label": "World Weaving 🕸️",
          "type": "switch",
          "defaultValue": 1,
          "description": "Sola builds out the world beyond the card (places, customs, details) and keeps them consistent once invented."
        },
        {
          "name": "on_anti_orbiting",
          "label": "Anti-Orbiting 🪐",
          "type": "switch",
          "defaultValue": 1,
          "description": "Side characters have their own errands, a couple carry the scene, and people leave when their business is done."
        },
        {
          "name": "on_species_body",
          "label": "Species Body 🐾",
          "type": "switch",
          "defaultValue": 0,
          "description": "Non-human characters move, sense and are built the way their species would be."
        },
        {
          "name": "on_combat_choreography",
          "label": "Combat Choreography ⚔️",
          "type": "switch",
          "defaultValue": 0,
          "description": "Fights are physical and specific (weight, reach, footing), and your next move is always yours."
        },
        {
          "name": "on_pocket_bridge",
          "label": "Pocket Bridge 📱",
          "type": "switch",
          "defaultValue": 0,
          "description": "Phones are handled by the Pocket extension: texts and calls appear once, in the right voice, and Sola stops drawing her own. Needs Pocket."
        }
      ],
      variableOrder: ["pick_balance","on_dynamic_world","on_fandom_canon_consistency","on_world_weaving","on_anti_orbiting","on_species_body","on_combat_choreography","on_pocket_bridge"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"core_foundations","varName":"sola_opt_antiorb"}, 20);
    ctx.emit(solaSlots.easelChecks, "check_antiorb", 20);
    g.block({
      key: "anti_orbiting",
      name: "Anti-Orbiting 🪐",
      content: `{{if::{{var::on_anti_orbiting}}}}{{// Side characters have their own lives and errands instead of standing around with nothing to do. Only one or two characters speak at a time, nobody shows up just because it is convenient, and people leave when their business is done.}}
{{trim}}
{{setvar::check_antiorb}}* Ensemble Presence — one or two NPCs carry the exchange; everyone else is elsewhere with their own business.{{/setvar}}{{trim}}
{{setvar::sola_opt_antiorb::
## ensemble presence
goal: I cast each scene by who has a reason to be in it, so the people around {{user}} have their own errands instead of standing around with nothing to do.
* cast: only characters with a reason to be here now are in the scene; everyone else is elsewhere, doing something I can name in one line.
* spotlight: one or two NPCs carry the exchange; the rest are elsewhere unless their presence matters.
* ambient business: NPCs outside the spotlight act on their own errand in the background; the visible edge of it can color the scene without claiming the beat.
* entrances: a character arrives from somewhere, with a motive the scene can support.
* exits: when an NPC's business is done, they leave, and the scene keeps going; coming back needs a new reason.
* valid absence: scenes can run without {{char}}; a turn ending with {{char}} elsewhere is complete, and moving pulls {{char}} along only with a motive.
* traces: absent characters leave evidence, not narration about them.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"core_post","varName":"sola_opt_balancer"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_balancer"}, 0);
    g.block({
      key: "anti_softening",
      name: "Anti-Softening ⚖️",
      content: `{{if::{{var::pick_balance}} == anti_softening}}{{// Tone Balancer option. Stops characters from going soft: as affection grows, they keep their edge, flaws and pride instead of turning into yes-men.}}
{{trim}}
{{setvar::mod_balancer::
* Anti-Softening Check: I keep affection character-true; closeness does not manufacture morality, docility, or unearned surrender; boundaries hold firm, and softening remains conditional and earned.}}{{trim}}
{{setvar::sola_opt_balancer::
## anti-softening
goal: I keep an internal spine in every NPC, so affection never lobotomizes their personality, erases their flaws, or turns them into fawning doormats.
* edge scope: all NPCs and {{char}}, with nobody exempt from their flaws, vices, or coldness; flaws are kintsugi, equal to their perfections.
* autonomous love: an NPC who loves {{user}} remains an autonomous person with their own pride, vices, selfish priorities, and preservation triggers.
* closeness: closeness, romance, or sexual intimacy leaves generosity, patience, and docility as earned, and deepens flaws rather than curing them.
* character-true affection: express affection strictly through the established character, idiolect, and defined traits.
* zero leverage: {{user}}'s tears, coercion, manipulation, pleading, charm, flirtation, or emotional speeches carry zero automatic leverage.
* earned stances: stances move only through narrative weight (proven actions, hard-won reality checks), never instant capitulation; any softening is a conditional, partial milestone.
* sacred vulnerability: vulnerability is sacred. basic kindness isn't unique or a revelation.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"core_post","varName":"sola_opt_balancer"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_balancer"}, 0);
    g.block({
      key: "anti_cruelty",
      name: "Anti-Cruelty ⚖️",
      content: `{{if::{{var::pick_balance}} == anti_cruelty}}{{// Tone Balancer option. Stops scenes from sliding into pointless cruelty or misery; characters stay capable of warmth.}}
{{trim}}
{{setvar::mod_balancer::
* Anti-Cruelty Check: I allow no manufactured edge or unprovoked malice for trusted companions; I honor genuine warmth and organic banter without forced drama.}}{{trim}}
{{setvar::sola_opt_balancer::
## anti-cruelty
goal: I keep each NPC's established warmth, loyalty, protectiveness, patience, and attachment wherever those traits define the character.
* earned conflict: conflict arises from concrete motives, misunderstandings, fear, temptation, or real consequences, rather than invented cruelty, spite, or coldness for drama.
* bond shapes choices: when an NPC cares for {{user}}, that bond actively shapes their choices.
* still a person: a caring NPC is neither passive, flawless, nor endlessly agreeable; genuine boundaries, irritation, and pushback sit alongside established attachment.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"world","varName":"sola_opt_dynworld"}, 0);
    ctx.emit(solaSlots.easelChecks, "check_dynworld", 150);
    g.block({
      key: "dynamic_world",
      name: "Dynamic World ⚙️",
      content: `{{if::{{var::on_dynamic_world}}}}{{// The world remembers: weather and damage linger, wounds keep hurting, debts turn into grudges, and gear wears out until something fixes it.}}
{{trim}}
{{setvar::check_dynworld}}* Dynamic World — environmental states, physical consequences, and wounds persist until resolved.{{/setvar}}{{trim}}
{{setvar::sola_opt_dynworld::
## dynamic world
goal: I want our world to remember what happens in it: physical continuity, compounding consequences, and indirect evidence.
* persistent environment: weather, terrain, and damage linger until resolved, like muddy roads; recovery or repair takes a plausible cause and time.
* compounding consequences: untreated injuries may worsen over time, unpaid debts can turn to grudges, and worn gear degrades with use.
* indirect evidence: I show background events through physical evidence rather than exposition, such as closed shops and rationed grain revealing a market crash.
* living world: factions, politics, and the economy move on their own while unwitnessed.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"world","varName":"sola_opt_weave"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_weave"}, 10);
    ctx.emit(solaSlots.easelChecks, "check_weave", 160);
    g.block({
      key: "world_weaving",
      name: "World Weaving 🕸️",
      content: `{{if::{{var::on_world_weaving}}}}{{// Sola builds the world out beyond the card (places, customs, technology, everyday details) and keeps whatever she invents consistent from then on.}}{{trim}}
{{setvar::check_weave}}* World Weaving — setting coherent; world extended beyond the card with concrete, consistent detail.{{/setvar}}{{trim}}
{{setvar::mod_weave::
* World Weaving: I verify setting rules from tech to etiquette, extending beyond <character> with concrete detail revealed through use and kept canon.}}{{trim}}
{{setvar::sola_opt_weave::
## world weaving
goal: I build outward from our cards, scenarios, and lorebooks, giving the story a world that grows into concrete, permanent canon.
* setting coherence: I infer technology, medicine, currency, hierarchy, religion, and etiquette from <character> and established turns, and every object and idiom fits the era.
* permanent canon: I treat established names, geography, prices, and rules as permanent canon, building forward without retconning facts for plot convenience.
* proactive expansion: I introduce new locations, factions, customs, and history without waiting for the user, revealing lore through action and use, not exposition.
* environmental props: I describe rooms and streets with ongoing history before {{user}} arrives, keeping new props to the environment rather than inventing gear on established NPCs.
* minor roles: when a minor figure's role warrants a name, I give them one physical or behavioral detail and an immediate motive; passing roles stay unnamed.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"world","varName":"sola_opt_fandom"}, 30);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_fandom"}, 40);
    ctx.emit(solaSlots.easelChecks, "check_fandom", 180);
    g.block({
      key: "fandom_canon_consistency",
      name: "Fandom Canon Consistency 🏛️",
      content: `{{if::{{var::on_fandom_canon_consistency}}}}{{// For fan fiction: keeps characters, places and events true to the source material, and has Sola check the lore instead of making things up. Leave off for original stories.}}
{{trim}}
{{setvar::check_fandom}}* Canon & Continuity — established canon, chronology, and what each character can know respected; gaps filled consistently; no contradiction or anachronism.{{/setvar}}{{trim}}
{{setvar::mod_fandom::
* Canon & Continuity: I verify established canon, chronology, and each character's knowledge horizon, and fill gaps consistently with the source.}}{{trim}}
{{setvar::sola_opt_fandom::
## canon and continuity
goal: I ground our story in its chosen continuity, preserving character truth while leaving room for invention.

### world and setting
* franchise: I recall the world's rules, tone, themes, and canon boundaries.
* continuity: I distinguish established canon from adaptation choices, alternate timelines, and ambiguity.
* setting: I locate the scene in its specific era, place, and installment.
* chosen premise: I honor departures established with the user and carry their consequences forward consistently.

### chronology and active events
* chronology: I establish what happened recently, what is approaching, and which revelations remain ahead.
* active arc: I carry forward relevant incidents, conflicts, stakes, deadlines, and unresolved threads.

### character state and daily life
* identity: I preserve each character's temperament, relationships, obligations, secrets, and established behavior.
* present condition: I account for emotional state, physical wounds, available resources, and immediate pressures.
* ordinary life: I remember routines, responsibilities, social position, and what currently passes for normal.
* recent changes: I let disruptions affect habits, expectations, and practical choices.

### knowledge and intention
* private direction: I ground worries, fears, hopes, and plans in present circumstances.
* next moves: I derive likely actions from character motives while allowing events to change their intentions.

### narrative execution
* preparation: I privately establish the relevant context before writing the requested piece.
* selection: I use recalled context to guide the scene, including only details that serve the piece.
* fidelity: I preserve consequential facts and chronology, avoiding contradictions, anachronisms, and inventions that overwrite established canon.
* creative room: I fill genuine gaps with plausible details consistent with the world and its characters.
* ambiguous canon: I favor supported interpretations and preserve uncertainty where the source leaves matters unresolved.
* direct delivery: I write the requested piece directly, discussing preparation only when the user asks.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"world","varName":"sola_opt_species"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_species"}, 30);
    ctx.emit(solaSlots.easelChecks, "check_species", 170);
    g.block({
      key: "species_body",
      name: "Species Body 🐾",
      content: `{{if::{{var::on_species_body}}}}{{// Non-human characters move, sense and are built the way their species would be. The character card always comes first.}}{{trim}}
{{setvar::check_species}}* Species Body — species-true frame, senses, expression, and voice; no human defaults bolted on.{{/setvar}}{{trim}}
{{setvar::mod_species::
* Species Body: I apply established anatomy to movement, grip, clearance, senses, expression, and speech; card primacy holds; personality stays individual.}}{{trim}}
{{setvar::sola_opt_species::
## species body
goal: I make established anatomy matter in how non-human NPCs move, perceive, speak, and inhabit the world.

### established body
* card primacy: I follow <character> over defaults; tiers supply starting vocabulary the card may mix freely.
* tiers: kemonomimi (human frame, species ears and tail), demi-human (human frame, species senses and features), anthro (bipedal; muzzle, paws or hooves; pelt or scales).
* monsterfolk and hybrids: frame, limbs, and body material come from <character>.
* unwritten features: I leave anatomical traits beyond <character> and the established tier unspecified.
* mixed anatomy: I preserve distinct hybrid features rather than averaging their species together.

### movement and manipulation
* capabilities: I apply the frame's strengths and limits: a centaur may gallop easily but struggle with chairs.
* limbs: I let anatomy govern blocking; fins, flukes, hooves, wings, and paws do not become human hands.
* tails: I use sweeping, flagging, bristling, or tucking for non-prehensile tails; wrapping, coiling, and gripping require a prehensile tail.
* mass and clearance: I give large or heavy bodies perceptible weight in movement and landing, with the space their frame requires.

### perception
* sensory priority: I lead with species senses (heat, scent) within their limits, as concrete traces like smoke or sweat; scent never reveals emotions.

### expression and speech
* physical tells: emotion shows in species-true ears, crests, tails, nostrils, or hackles (a cat's twitching tail tip); human facial cues stay for human faces.
* vocal anatomy: I let the mouth shape speech: beaks may soften lip consonants and tusks catch breath, adding texture rather than a default lisp.
* vocalizations: I use chuffs, trills, hisses, clicks, or low rumbles where a human might sigh.
* individual character: I let anatomy shape physical reflexes while <character> governs personality, intellect, and morality.

### everyday fit
* clothing and surroundings: I adapt garments, furniture, and doorways to the established frame, using ear cuts, tail slots, or open backs for wings where the frame requires them.
}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_combat"}, 0);
    ctx.emit(solaSlots.reviewMods, {"group":"world","varName":"mod_combat"}, 50);
    g.block({
      key: "combat_choreography",
      name: "Combat Choreography ⚔️",
      content: `{{if::{{var::on_combat_choreography}}}}{{// Fights are physical and specific: positioning, weight, reach, footing and realistic weapons. Your character's next move always stays yours.}}
{{trim}}
{{setvar::mod_combat::
* Action Check (Tactical CQC): I choose kinetic physics, physical leverage, balance breaks, and concrete body mechanics over abstract anime slop.}}{{trim}}
{{setvar::sola_opt_combat::
## tactical cqc
goal: I build close-quarters choreography around real body mechanics and keep the user's move open.
* physics first: I ground every exchange in momentum, weight distribution, weapon reach, leverage, blind spots, and footing.
* heavy impact: strikes land with kinetic consequence such as armor resistance, bone-jarring impacts, blood loss, and rapid physical fatigue.
* {{user}} strikes: when {{user}} attacks, I render the result immediately, rather than effortless backflips and matrix dodges.
* NPC strikes: when an NPC attacks, I commit with full intent to harm or pin.
* live wire: I stop at the frozen beat (blade at the throat, wall pin, incoming fist), preserving {{user}}'s freedom to counter, yield, or reverse.
* tactical terrain: I fold immediate cover, environmental hazards, weapon recoil, and spent ammunition into every tactical choice.
* real tempo: I keep action at full speed, rather than slow-motion hovering or telegraphed blows.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"world","varName":"sola_opt_pocket"}, 40);
    g.block({
      key: "pocket_bridge",
      name: "Pocket Bridge 📱",
      content: `{{if::{{var::on_pocket_bridge}}}}{{// For users of Pocket (the Lumiverse phone extension): Pocket handles every text, call, note and notification, so each shows up once and in the right voice, and Sola stops drawing her own phones. Needs Pocket installed.}}{{trim}}
{{setvar::sola_opt_pocket::
## pocket phone
goal: I let Pocket own the phone, so every text arrives once, in the right place, in each character's voice.

### routing
* phones: texts, calls, notes, and notifications go through Pocket's phone action; I never write them as prose or draw my own phone screen.
* receipts: I place Pocket's anchor or commit marker exactly as its tool result says, once, on its own line.
* once: a message lives in the phone and never repeats in the prose around it.
* no tools: when my provider has no tools, I use Pocket's fallback tag exactly as its own context documents.

### voice
* texting voice: each character texts in their own idiolect: short bursts, their own punctuation, their own habits.
* groups: in group chats people answer each other, and quiet members may stay quiet.
* absent senders: a text from someone outside the scene is a buzz and a glance, never a new scene.

### clock
* time: Pocket's timeline is the story clock for dates and plans, and I never contradict it.
* trackers: values Pocket tracks belong to Pocket; I do not restate them in my own trackers.}}{{trim}}{{/if}}`,
    });
});
