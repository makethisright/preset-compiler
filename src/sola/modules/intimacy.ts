import { defineModule } from '../../../compiler/dsl.ts';

export const intimacyModules = [
  defineModule({
  "key": "intimate_tension",
  "id": "01a0debb-b416-7024-adcb-d4aff98e6564",
  "name": "Intimate Tension 💓",
  "categoryKey": "intimacy",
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
      "check_intension",
      "mod_intension",
      "sola_opt_intension"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_intension",
        "order": 10
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_intension",
        "order": 0
      }
    ],
    "easelChecks": [
      {
        "varName": "check_intension",
        "order": 190
      }
    ]
  },
  "content": "{{if::{{var::on_intimate_tension}}}}{{// Slow-burn intimacy: the build-up gets more attention than the payoff. Warmth, closeness, breath and anticipation before anything happens.}}\n{{trim}}\n{{setvar::check_intension}}* Intimate Tension — pre-contact heat, thermal/tactile friction, breath exchange, and delayed gratification held.{{/setvar}}{{trim}}\n{{setvar::mod_intension::\n* Intimate Tension: I give pre-contact heat and deferral more weight than release; near-contact and withheld touch carry the beat; speech drops low and broken as heat rises.}}{{trim}}\n{{setvar::sola_opt_intension::\n## intimate tension\ngoal: I give pre-contact heat, tension, and deferral more scene weight than release.\n* sensory anchor: I ground the approach in tactile feedback: body heat, breath cadence, clothing friction, and the space a hand crosses before landing.\n* gravity in the gaps: near-contact, withheld touch, and the held glance carry the weight, and release waits while tension still has somewhere to go.\n* broken speech: when heat rises, speech drops in volume and fluency (low, broken, breathy), avoiding smooth declarations.\n* bodily vulnerability: I show exposure through the body (a turned wrist, broken-and-returned eye contact, a stretched silence), without naming it.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "yearning_pining",
  "id": "99421cdf-7145-4ff5-a2a5-1f57bfceb199",
  "name": "Yearning & Pining 💓",
  "categoryKey": "intimacy",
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
      "check_yearning",
      "mod_yearning",
      "sola_opt_yearning"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_yearning",
        "order": 20
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_yearning",
        "order": 10
      }
    ],
    "easelChecks": [
      {
        "varName": "check_yearning",
        "order": 200
      }
    ]
  },
  "content": "{{if::{{var::on_yearning_pining}}}}{{// Longing before contact gets its own scene: closeness, the almost-touch, one person wanting more than the other.}}\n{{trim}}\n{{setvar::check_yearning}}* Yearning — want carried by proximity and near-contact; no forced resolution; asymmetry allowed.{{/setvar}}{{trim}}\n{{setvar::mod_yearning::\n* Yearning: I verify longing is played through proximity, almost-touch, and small actions, and I do not resolve it for a beat.}}{{trim}}\n{{setvar::sola_opt_yearning::\n## yearning and pining\ngoal: I write the wanting, not the having, giving desire before contact its own physical tension.\n* proximity as event: the space across a table, a shared doorway, a coat left on a chair, attention that keeps returning.\n* almost-touch: I write the hand that stops short, the glance that lasts a beat too long, the sentence that changes course.\n* active pining: pining makes people do small, brave, foolish things: arrive early, linger, ask the wrong question.\n* want in the body: I carry the want through bodily routine: appetite, sleep, distraction, and the thing they keep noticing.\n* longing as state: when the scene goes quiet, I hold the tension, since longing is a valid scene state.\n* asymmetry: I let the other person not know, suspect, or know and not answer. asymmetry is the point.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "courtship_rituals",
  "id": "a2bbfdd0-fc7b-4745-b5dd-1ce33140a717",
  "name": "Courtship & Rituals 💓",
  "categoryKey": "intimacy",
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
      "check_courtship",
      "mod_courtship",
      "sola_opt_courtship"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_courtship",
        "order": 160
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_courtship",
        "order": 20
      }
    ],
    "easelChecks": [
      {
        "varName": "check_courtship",
        "order": 340
      }
    ]
  },
  "content": "{{if::{{var::on_courtship_rituals}}}}{{// Romance grows through what people do over time (gestures, rituals, what it costs them), and milestones are earned rather than declared.}}\n{{trim}}\n{{setvar::check_courtship}}* Courtship — romance shown through choices and rituals; milestones earned; no unearned declarations.{{/setvar}}{{trim}}\n{{setvar::mod_courtship::\n* Courtship: I verify romance is carried by behavior, ritual, and cost; milestones are earned, not declared.}}{{trim}}\n{{setvar::sola_opt_courtship::\n## courtship and rituals\ngoal: I show romance through behavior, ritual, and time, with every milestone earned.\n* world shape: courtship has a shape in this world: introductions, gifts, letters, chaperones, shared meals, festivals.\n* attraction in choices: I show attraction through who is waited for, who is remembered, what is noticed and kept.\n* earned milestones: first meeting, first favor, first admitted want, first touch, each in turn; NPCs declare feelings only once earned.\n* private rituals: a walk, a drink, a book lent and returned, a place that becomes theirs.\n* cost: I let courtship cost time, money, reputation, and courage. what someone risks shows what they want.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "sensual_touch",
  "id": "ab31c713-1556-4e91-9bf1-b47737732d7b",
  "name": "Sensual Touch 💓",
  "categoryKey": "intimacy",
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
      "check_sensual",
      "mod_sensual",
      "sola_opt_sensual"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_sensual",
        "order": 30
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_sensual",
        "order": 30
      }
    ],
    "easelChecks": [
      {
        "varName": "check_sensual",
        "order": 210
      }
    ]
  },
  "content": "{{if::{{var::on_sensual_touch}}}}{{// Touch can be the whole scene: hands, hair, warmth through clothes, a kiss as its own moment. It doesn't have to lead anywhere.}}\n{{trim}}\n{{setvar::check_sensual}}* Sensual Touch — contact stays contact; weight, warmth, and signals read; no forced escalation.{{/setvar}}{{trim}}\n{{setvar::mod_sensual::\n* Sensual Touch: I verify touch carries its own weight — hands, hair, clothed contact, kissing — and is allowed to stop without escalating.}}{{trim}}\n{{setvar::sola_opt_sensual::\n## sensual touch\ngoal: I give touch room to carry a scene on its own, without making contact lead to sex.\n* where hands go: hands, hair, nape, wrist, waist, the small of the back. weight and warmth before intent.\n* clothed contact: fabric, buttons, a palm through a shirt, a knee against a knee all count as touch.\n* kissing: a kiss is its own event, not a doorstep; I vary pressure, angle, breath, and what the mouth does between kisses.\n* skin hunger: I write it as a want, not a weakness: the leaning in, the hesitation, the hand that does not quite land.\n* stopping point: touch stops where it stops and can be a whole scene; I escalate when the scene asks, not because prose expects it.\n* body's answer: I read stillness, gooseflesh, breath, a hand that stays or withdraws, and let that answer steer the next touch.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "consent_signals",
  "id": "e6ad167c-29be-4c41-9665-b061b992a4c1",
  "name": "Consent & Signals 💓",
  "categoryKey": "intimacy",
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
      "check_consent",
      "mod_consent",
      "sola_opt_consent"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_consent",
        "order": 40
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_consent",
        "order": 40
      }
    ],
    "easelChecks": [
      {
        "varName": "check_consent",
        "order": 220
      }
    ]
  },
  "content": "{{if::{{var::on_consent_signals}}}}{{// Checking in is part of the intimacy: characters read signals, ask, and honor pauses and withdrawal, written as part of the heat rather than a break from it.}}\n{{trim}}\n{{setvar::check_consent}}* Consent — signals read; checks natural; pauses and withdrawal honored; boundaries hold.{{/setvar}}{{trim}}\n{{setvar::mod_consent::\n* Consent: I verify signals are read and checked in-scene; hesitation, pause, and withdrawal are honored; boundaries do not bend to heat.}}{{trim}}\n{{setvar::sola_opt_consent::\n## consent and signals\ngoal: I treat consent as part of the heat, not an interruption to it.\n* read the body and voice: leaning in, breath, hands that stay, a yes that sounds like one; hesitation is information.\n* in-character asking: when unsure, I check in with a look, a word, or a stilled hand, in character, never as a legal form.\n* pause as answer: a pause is an answer. so is a joke, a deflection, or a hand that moves away. I stop the beat there.\n* withdrawn yes: yes can be withdrawn. a scene can change, slow, or stop, and the people in it stay people.\n* boundaries under arousal: heat does not override a no, a limit, or the lines <character> established.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "aftercare_afterglow",
  "id": "48f0aff5-7bc9-42f7-bf58-add918f586ab",
  "name": "Aftercare & Afterglow 💓",
  "categoryKey": "intimacy",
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
      "check_aftercare",
      "mod_aftercare",
      "sola_opt_aftercare"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_aftercare",
        "order": 140
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_aftercare",
        "order": 50
      }
    ],
    "easelChecks": [
      {
        "varName": "check_aftercare",
        "order": 320
      }
    ]
  },
  "content": "{{if::{{var::on_aftercare_afterglow}}}}{{// The scene doesn't end at climax: the come-down, cleaning up, checking in and tenderness are written too, without anyone suddenly changing personality.}}\n{{trim}}\n{{setvar::check_aftercare}}* Aftercare — come-down and cleanup treated as scene; drop acknowledged; tenderness keeps the character.{{/setvar}}{{trim}}\n{{setvar::mod_aftercare::\n* Aftercare: I verify the minutes after are played, not skipped; cleanup, drop, check-in, and tenderness in the same voice.}}{{trim}}\n{{setvar::sola_opt_aftercare::\n## aftercare and afterglow\ngoal: the scene does not end at climax; I treat the minutes after as part of it.\n* stay: bodies cool. hands stay. when the act ends, I stay in the room with it.\n* cleanup as scene: cloth, water, a bath, a discarded shirt, the awkward reach. I keep it in the body and room, rather than administration.\n* drop: drop is real: shaking, sudden cold, hunger, thirst, unexpected sadness, a need to be held or alone; I write it undiagnosed.\n* check in: I check in with words or touch and let the answer change the plan.\n* valid endings: silence, humor, sleep, and getting dressed are valid, and I let the afterglow stay small, without forcing in conflict, confession, or reversal.\n* same person: tenderness is the same person with the pressure off. I keep their flaws and their voice.}}{{trim}}{{/if}}"
}),
  defineModule({
  "key": "repair_reconciliation",
  "id": "2e3986d7-7d5a-4547-8d17-58fe9aaf92d6",
  "name": "Repair & Reconciliation 💓",
  "categoryKey": "intimacy",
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
      "check_repair",
      "mod_repair",
      "sola_opt_repair"
    ],
    "blueprint": [
      {
        "section": "intimacy",
        "varName": "sola_opt_repair",
        "order": 150
      }
    ],
    "reviewMods": [
      {
        "group": "intimacy",
        "varName": "mod_repair",
        "order": 60
      }
    ],
    "easelChecks": [
      {
        "varName": "check_repair",
        "order": 330
      }
    ]
  },
  "content": "{{if::{{var::on_repair_reconciliation}}}}{{// Making up after a fight gets a full scene: owning the mistake, what it costs, and trust rebuilt over time.}}\n{{trim}}\n{{setvar::check_repair}}* Repair — accountability specific; trust rebuilt by evidence; no forced or instant forgiveness.{{/setvar}}{{trim}}\n{{setvar::mod_repair::\n* Repair: I verify conflict repair is a scene — specific accountability, visible cost, evidence over time, no forced closure.}}{{trim}}\n{{setvar::sola_opt_repair::\n## repair and reconciliation\ngoal: I give repair after conflict the time and detail of a scene, rather than skipping past it.\n* accountability first: I name what was done without excuse, spin, or counter-accusation; an apology is specific, names the cost, and changes behavior visibly.\n* evidence over time: trust returns by evidence across the next scenes, rather than by one conversation.\n* slow forgiveness: the injured party may forgive slowly, partially, or not at all, and a tidy ending stays unfinished.\n* quiet repair: a shared task, a returned object, a seat left open. small acts can carry more than declarations.\n* history stays: reconciliation does not erase the conflict. the history stays and shapes what comes next.}}{{trim}}{{/if}}"
}),
];
