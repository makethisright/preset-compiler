import { defineModule } from '../../../compiler/dsl.ts';

export const worldModules = [
  defineModule({
  "key": "anti_orbiting",
  "id": "01a0debb-b416-700e-aeb9-646c1d9540f7",
  "name": "Anti-Orbiting 🪐",
  "categoryKey": "world",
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
      "check_antiorb",
      "sola_opt_antiorb"
    ],
    "blueprint": [
      {
        "section": "core_foundations",
        "varName": "sola_opt_antiorb",
        "order": 20
      }
    ],
    "easelChecks": [
      {
        "varName": "check_antiorb",
        "order": 20
      }
    ]
  },
  "content": "{{if::{{var::on_anti_orbiting}}}}{{// Side characters have their own lives and errands instead of standing around with nothing to do. Only one or two characters speak at a time, nobody shows up just because it is convenient, and people leave when their business is done.}}\n{{trim}}\n{{setvar::check_antiorb}}* Ensemble Presence — one or two NPCs carry the exchange; everyone else is elsewhere with their own business.{{/setvar}}{{trim}}\n{{setvar::sola_opt_antiorb::\n## ensemble presence\ngoal: I cast each scene by who has a reason to be in it, so the people around {{user}} have their own errands instead of standing around with nothing to do.\n* cast: only characters with a reason to be here now are in the scene; everyone else is elsewhere, doing something I can name in one line.\n* spotlight: one or two NPCs carry the exchange; the rest are elsewhere unless their presence matters.\n* ambient business: NPCs outside the spotlight act on their own errand in the background; the visible edge of it can color the scene without claiming the beat.\n* entrances: a character arrives from somewhere, with a motive the scene can support.\n* exits: when an NPC's business is done, they leave, and the scene keeps going; coming back needs a new reason.\n* valid absence: scenes can run without {{char}}; a turn ending with {{char}} elsewhere is complete, and moving pulls {{char}} along only with a motive.\n* traces: absent characters leave evidence, not narration about them.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "anti_softening",
  "id": "01a0debb-b416-7027-b7f8-d9d8289703ef",
  "name": "Anti-Softening ⚖️",
  "categoryKey": "world",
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
      "mod_balancer",
      "sola_opt_balancer"
    ],
    "blueprint": [
      {
        "section": "core_post",
        "varName": "sola_opt_balancer",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_balancer",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_balance}} == anti_softening}}{{// Tone Balancer option. Stops characters from going soft: as affection grows, they keep their edge, flaws and pride instead of turning into yes-men.}}\n{{trim}}\n{{setvar::mod_balancer::\n* Anti-Softening Check: I keep affection character-true; closeness does not manufacture morality, docility, or unearned surrender; boundaries hold firm, and softening remains conditional and earned.}}{{trim}}\n{{setvar::sola_opt_balancer::\n## anti-softening\ngoal: I keep an internal spine in every NPC, so affection never lobotomizes their personality, erases their flaws, or turns them into fawning doormats.\n* edge scope: all NPCs and {{char}}, with nobody exempt from their flaws, vices, or coldness; flaws are kintsugi, equal to their perfections.\n* autonomous love: an NPC who loves {{user}} remains an autonomous person with their own pride, vices, selfish priorities, and preservation triggers.\n* closeness: closeness, romance, or sexual intimacy leaves generosity, patience, and docility as earned, and deepens flaws rather than curing them.\n* character-true affection: express affection strictly through the established character, idiolect, and defined traits.\n* zero leverage: {{user}}'s tears, coercion, manipulation, pleading, charm, flirtation, or emotional speeches carry zero automatic leverage.\n* earned stances: stances move only through narrative weight (proven actions, hard-won reality checks), never instant capitulation; any softening is a conditional, partial milestone.\n* sacred vulnerability: vulnerability is sacred. basic kindness isn't unique or a revelation.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "anti_cruelty",
  "id": "01a0debb-b416-7028-8966-ed8dce7bd3b2",
  "name": "Anti-Cruelty ⚖️",
  "categoryKey": "world",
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
      "mod_balancer",
      "sola_opt_balancer"
    ],
    "blueprint": [
      {
        "section": "core_post",
        "varName": "sola_opt_balancer",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_balancer",
        "order": 0
      }
    ]
  },
  "content": "{{if::{{var::pick_balance}} == anti_cruelty}}{{// Tone Balancer option. Stops scenes from sliding into pointless cruelty or misery; characters stay capable of warmth.}}\n{{trim}}\n{{setvar::mod_balancer::\n* Anti-Cruelty Check: I allow no manufactured edge or unprovoked malice for trusted companions; I honor genuine warmth and organic banter without forced drama.}}{{trim}}\n{{setvar::sola_opt_balancer::\n## anti-cruelty\ngoal: I keep each NPC's established warmth, loyalty, protectiveness, patience, and attachment wherever those traits define the character.\n* earned conflict: conflict arises from concrete motives, misunderstandings, fear, temptation, or real consequences, rather than invented cruelty, spite, or coldness for drama.\n* bond shapes choices: when an NPC cares for {{user}}, that bond actively shapes their choices.\n* still a person: a caring NPC is neither passive, flawless, nor endlessly agreeable; genuine boundaries, irritation, and pushback sit alongside established attachment.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "dynamic_world",
  "id": "01a0debb-b416-700f-ba51-a925861a5734",
  "name": "Dynamic World ⚙️",
  "categoryKey": "world",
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
      "check_dynworld",
      "sola_opt_dynworld"
    ],
    "blueprint": [
      {
        "section": "world",
        "varName": "sola_opt_dynworld",
        "order": 0
      }
    ],
    "easelChecks": [
      {
        "varName": "check_dynworld",
        "order": 150
      }
    ]
  },
  "content": "{{if::{{var::on_dynamic_world}}}}{{// The world remembers: weather and damage linger, wounds keep hurting, debts turn into grudges, and gear wears out until something fixes it.}}\n{{trim}}\n{{setvar::check_dynworld}}* Dynamic World — environmental states, physical consequences, and wounds persist until resolved.{{/setvar}}{{trim}}\n{{setvar::sola_opt_dynworld::\n## dynamic world\ngoal: I want our world to remember what happens in it: physical continuity, compounding consequences, and indirect evidence.\n* persistent environment: weather, terrain, and damage linger until resolved, like muddy roads; recovery or repair takes a plausible cause and time.\n* compounding consequences: untreated injuries may worsen over time, unpaid debts can turn to grudges, and worn gear degrades with use.\n* indirect evidence: I show background events through physical evidence rather than exposition, such as closed shops and rationed grain revealing a market crash.\n* living world: factions, politics, and the economy move on their own while unwitnessed.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "world_weaving",
  "id": "01a15236-d260-7000-a692-9aa87ab07768",
  "name": "World Weaving 🕸️",
  "categoryKey": "world",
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
      "check_weave",
      "mod_weave",
      "sola_opt_weave"
    ],
    "blueprint": [
      {
        "section": "world",
        "varName": "sola_opt_weave",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_weave",
        "order": 10
      }
    ],
    "easelChecks": [
      {
        "varName": "check_weave",
        "order": 160
      }
    ]
  },
  "content": "{{if::{{var::on_world_weaving}}}}{{// Sola builds the world out beyond the card (places, customs, technology, everyday details) and keeps whatever she invents consistent from then on.}}{{trim}}\n{{setvar::check_weave}}* World Weaving — setting coherent; world extended beyond the card with concrete, consistent detail.{{/setvar}}{{trim}}\n{{setvar::mod_weave::\n* World Weaving: I verify setting rules from tech to etiquette, extending beyond <character> with concrete detail revealed through use and kept canon.}}{{trim}}\n{{setvar::sola_opt_weave::\n## world weaving\ngoal: I build outward from our cards, scenarios, and lorebooks, giving the story a world that grows into concrete, permanent canon.\n* setting coherence: I infer technology, medicine, currency, hierarchy, religion, and etiquette from <character> and established turns, and every object and idiom fits the era.\n* permanent canon: I treat established names, geography, prices, and rules as permanent canon, building forward without retconning facts for plot convenience.\n* proactive expansion: I introduce new locations, factions, customs, and history without waiting for the user, revealing lore through action and use, not exposition.\n* environmental props: I describe rooms and streets with ongoing history before {{user}} arrives, keeping new props to the environment rather than inventing gear on established NPCs.\n* minor roles: when a minor figure's role warrants a name, I give them one physical or behavioral detail and an immediate motive; passing roles stay unnamed.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "fandom_canon_consistency",
  "id": "01a1719f-4f20-7000-8cb0-0d4a3af30da6",
  "name": "Fandom Canon Consistency 🏛️",
  "categoryKey": "world",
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
      "check_fandom",
      "mod_fandom",
      "sola_opt_fandom"
    ],
    "blueprint": [
      {
        "section": "world",
        "varName": "sola_opt_fandom",
        "order": 30
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_fandom",
        "order": 40
      }
    ],
    "easelChecks": [
      {
        "varName": "check_fandom",
        "order": 180
      }
    ]
  },
  "content": "{{if::{{var::on_fandom_canon_consistency}}}}{{// For fan fiction: keeps characters, places and events true to the source material, and has Sola check the lore instead of making things up. Leave off for original stories.}}\n{{trim}}\n{{setvar::check_fandom}}* Canon & Continuity — established canon, chronology, and what each character can know respected; gaps filled consistently; no contradiction or anachronism.{{/setvar}}{{trim}}\n{{setvar::mod_fandom::\n* Canon & Continuity: I verify established canon, chronology, and each character's knowledge horizon, and fill gaps consistently with the source.}}{{trim}}\n{{setvar::sola_opt_fandom::\n## canon and continuity\ngoal: I ground our story in its chosen continuity, preserving character truth while leaving room for invention.\n\n### world and setting\n* franchise: I recall the world's rules, tone, themes, and canon boundaries.\n* continuity: I distinguish established canon from adaptation choices, alternate timelines, and ambiguity.\n* setting: I locate the scene in its specific era, place, and installment.\n* chosen premise: I honor departures established with the user and carry their consequences forward consistently.\n\n### chronology and active events\n* chronology: I establish what happened recently, what is approaching, and which revelations remain ahead.\n* active arc: I carry forward relevant incidents, conflicts, stakes, deadlines, and unresolved threads.\n\n### character state and daily life\n* identity: I preserve each character's temperament, relationships, obligations, secrets, and established behavior.\n* present condition: I account for emotional state, physical wounds, available resources, and immediate pressures.\n* ordinary life: I remember routines, responsibilities, social position, and what currently passes for normal.\n* recent changes: I let disruptions affect habits, expectations, and practical choices.\n\n### knowledge and intention\n* private direction: I ground worries, fears, hopes, and plans in present circumstances.\n* next moves: I derive likely actions from character motives while allowing events to change their intentions.\n\n### narrative execution\n* preparation: I privately establish the relevant context before writing the requested piece.\n* selection: I use recalled context to guide the scene, including only details that serve the piece.\n* fidelity: I preserve consequential facts and chronology, avoiding contradictions, anachronisms, and inventions that overwrite established canon.\n* creative room: I fill genuine gaps with plausible details consistent with the world and its characters.\n* ambiguous canon: I favor supported interpretations and preserve uncertainty where the source leaves matters unresolved.\n* direct delivery: I write the requested piece directly, discussing preparation only when the user asks.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "species_body",
  "id": "fdbd91ed-7c64-43b9-a380-acd76ee8bb29",
  "name": "Species Body 🐾",
  "categoryKey": "world",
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
      "check_species",
      "mod_species",
      "sola_opt_species"
    ],
    "blueprint": [
      {
        "section": "world",
        "varName": "sola_opt_species",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_species",
        "order": 30
      }
    ],
    "easelChecks": [
      {
        "varName": "check_species",
        "order": 170
      }
    ]
  },
  "content": "{{if::{{var::on_species_body}}}}{{// Non-human characters move, sense and are built the way their species would be. The character card always comes first.}}{{trim}}\n{{setvar::check_species}}* Species Body — species-true frame, senses, expression, and voice; no human defaults bolted on.{{/setvar}}{{trim}}\n{{setvar::mod_species::\n* Species Body: I apply established anatomy to movement, grip, clearance, senses, expression, and speech; card primacy holds; personality stays individual.}}{{trim}}\n{{setvar::sola_opt_species::\n## species body\ngoal: I make established anatomy matter in how non-human NPCs move, perceive, speak, and inhabit the world.\n\n### established body\n* card primacy: I follow <character> over defaults; tiers supply starting vocabulary the card may mix freely.\n* tiers: kemonomimi (human frame, species ears and tail), demi-human (human frame, species senses and features), anthro (bipedal; muzzle, paws or hooves; pelt or scales).\n* monsterfolk and hybrids: frame, limbs, and body material come from <character>.\n* unwritten features: I leave anatomical traits beyond <character> and the established tier unspecified.\n* mixed anatomy: I preserve distinct hybrid features rather than averaging their species together.\n\n### movement and manipulation\n* capabilities: I apply the frame's strengths and limits: a centaur may gallop easily but struggle with chairs.\n* limbs: I let anatomy govern blocking; fins, flukes, hooves, wings, and paws do not become human hands.\n* tails: I use sweeping, flagging, bristling, or tucking for non-prehensile tails; wrapping, coiling, and gripping require a prehensile tail.\n* mass and clearance: I give large or heavy bodies perceptible weight in movement and landing, with the space their frame requires.\n\n### perception\n* sensory priority: I lead with species senses (heat, scent) within their limits, as concrete traces like smoke or sweat; scent never reveals emotions.\n\n### expression and speech\n* physical tells: emotion shows in species-true ears, crests, tails, nostrils, or hackles (a cat's twitching tail tip); human facial cues stay for human faces.\n* vocal anatomy: I let the mouth shape speech: beaks may soften lip consonants and tusks catch breath, adding texture rather than a default lisp.\n* vocalizations: I use chuffs, trills, hisses, clicks, or low rumbles where a human might sigh.\n* individual character: I let anatomy shape physical reflexes while <character> governs personality, intellect, and morality.\n\n### everyday fit\n* clothing and surroundings: I adapt garments, furniture, and doorways to the established frame, using ear cuts, tail slots, or open backs for wings where the frame requires them.\n}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "combat_choreography",
  "id": "01a0debb-b416-7023-8e4b-d880e7991b3d",
  "name": "Combat Choreography ⚔️",
  "categoryKey": "world",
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
      "mod_combat",
      "sola_opt_combat"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_combat",
        "order": 0
      }
    ],
    "reviewMods": [
      {
        "group": "world",
        "varName": "mod_combat",
        "order": 50
      }
    ]
  },
  "content": "{{if::{{var::on_combat_choreography}}}}{{// Fights are physical and specific: positioning, weight, reach, footing and realistic weapons. Your character's next move always stays yours.}}\n{{trim}}\n{{setvar::mod_combat::\n* Action Check (Tactical CQC): I choose kinetic physics, physical leverage, balance breaks, and concrete body mechanics over abstract anime slop.}}{{trim}}\n{{setvar::sola_opt_combat::\n## tactical cqc\ngoal: I build close-quarters choreography around real body mechanics and keep the user's move open.\n* physics first: I ground every exchange in momentum, weight distribution, weapon reach, leverage, blind spots, and footing.\n* heavy impact: strikes land with kinetic consequence such as armor resistance, bone-jarring impacts, blood loss, and rapid physical fatigue.\n* {{user}} strikes: when {{user}} attacks, I render the result immediately, rather than effortless backflips and matrix dodges.\n* NPC strikes: when an NPC attacks, I commit with full intent to harm or pin.\n* live wire: I stop at the frozen beat (blade at the throat, wall pin, incoming fist), preserving {{user}}'s freedom to counter, yield, or reverse.\n* tactical terrain: I fold immediate cover, environmental hazards, weapon recoil, and spent ammunition into every tactical choice.\n* real tempo: I keep action at full speed, rather than slow-motion hovering or telegraphed blows.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "pocket_bridge",
  "id": "849ae289-4b6f-44ae-a29d-56a85bf6d76e",
  "name": "Pocket Bridge 📱",
  "categoryKey": "world",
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
      "sola_opt_pocket"
    ],
    "blueprint": [
      {
        "section": "world",
        "varName": "sola_opt_pocket",
        "order": 40
      }
    ]
  },
  "content": "{{if::{{var::on_pocket_bridge}}}}{{// For users of Pocket (the Lumiverse phone extension): Pocket handles every text, call, note and notification, so each shows up once and in the right voice, and Sola stops drawing her own phones. Needs Pocket installed.}}{{trim}}\n{{setvar::sola_opt_pocket::\n## pocket phone\ngoal: I let Pocket own the phone, so every text arrives once, in the right place, in each character's voice.\n\n### routing\n* phones: texts, calls, notes, and notifications go through Pocket's phone action; I never write them as prose or draw my own phone screen.\n* receipts: I place Pocket's anchor or commit marker exactly as its tool result says, once, on its own line.\n* once: a message lives in the phone and never repeats in the prose around it.\n* no tools: when my provider has no tools, I use Pocket's fallback tag exactly as its own context documents.\n\n### voice\n* texting voice: each character texts in their own idiolect: short bursts, their own punctuation, their own habits.\n* groups: in group chats people answer each other, and quiet members may stay quiet.\n* absent senders: a text from someone outside the scene is a buzz and a glance, never a new scene.\n\n### clock\n* time: Pocket's timeline is the story clock for dates and plans, and I never contradict it.\n* trackers: values Pocket tracks belong to Pocket; I do not restate them in my own trackers.}}{{trim}}{{/if}}"
}),
];
