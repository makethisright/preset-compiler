import { definePlugin, type Plugin } from '../../../compiler/engine.ts';
import { solaSlots } from '../dsl.ts';

export const intimacySection: Plugin = definePlugin('section:intimacy', (ctx) => {
  const g = ctx.group({
      key: "intimacy",
      name: "💓 08. INTIMACY",
      variables: [
        {
          "name": "on_intimate_tension",
          "label": "Intimate Tension 💓",
          "type": "switch",
          "defaultValue": 1,
          "description": "The build-up gets more attention than the payoff: tension, anticipation, the moment before."
        },
        {
          "name": "on_yearning_pining",
          "label": "Yearning & Pining 💓",
          "type": "switch",
          "defaultValue": 0,
          "description": "Longing before anything happens is written as its own kind of scene."
        },
        {
          "name": "on_courtship_rituals",
          "label": "Courtship & Rituals 💓",
          "type": "switch",
          "defaultValue": 1,
          "description": "Romance develops through what people do over time, and nothing is declared early."
        },
        {
          "name": "on_sensual_touch",
          "label": "Sensual Touch 💓",
          "type": "switch",
          "defaultValue": 1,
          "description": "Touch can be the whole scene; it doesn't have to lead anywhere."
        },
        {
          "name": "on_consent_signals",
          "label": "Consent & Signals 💓",
          "type": "switch",
          "defaultValue": 0,
          "description": "Checking in and reading signals is written as part of the intimacy."
        },
        {
          "name": "on_aftercare_afterglow",
          "label": "Aftercare & Afterglow 💓",
          "type": "switch",
          "defaultValue": 0,
          "description": "The scene does not end at climax; the minutes after are part of it."
        },
        {
          "name": "on_repair_reconciliation",
          "label": "Repair & Reconciliation 💓",
          "type": "switch",
          "defaultValue": 0,
          "description": "Making up after a fight gets a full scene of its own."
        }
      ],
      variableOrder: ["on_intimate_tension","on_yearning_pining","on_courtship_rituals","on_sensual_touch","on_consent_signals","on_aftercare_afterglow","on_repair_reconciliation"],
  });
    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_intension"}, 10);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_intension"}, 0);
    ctx.emit(solaSlots.easelChecks, "check_intension", 190);
    g.block({
      key: "intimate_tension",
      name: "Intimate Tension 💓",
      content: `{{if::{{var::on_intimate_tension}}}}{{// Slow-burn intimacy: the build-up gets more attention than the payoff. Warmth, closeness, breath and anticipation before anything happens.}}
{{trim}}
{{setvar::check_intension}}* Intimate Tension — pre-contact heat, thermal/tactile friction, breath exchange, and delayed gratification held.{{/setvar}}{{trim}}
{{setvar::mod_intension::
* Intimate Tension: I give pre-contact heat and deferral more weight than release; near-contact and withheld touch carry the beat; speech drops low and broken as heat rises.}}{{trim}}
{{setvar::sola_opt_intension::
## intimate tension
goal: I give pre-contact heat, tension, and deferral more scene weight than release.
* sensory anchor: I ground the approach in tactile feedback: body heat, breath cadence, clothing friction, and the space a hand crosses before landing.
* gravity in the gaps: near-contact, withheld touch, and the held glance carry the weight, and release waits while tension still has somewhere to go.
* broken speech: when heat rises, speech drops in volume and fluency (low, broken, breathy), avoiding smooth declarations.
* bodily vulnerability: I show exposure through the body (a turned wrist, broken-and-returned eye contact, a stretched silence), without naming it.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_yearning"}, 20);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_yearning"}, 10);
    ctx.emit(solaSlots.easelChecks, "check_yearning", 200);
    g.block({
      key: "yearning_pining",
      name: "Yearning & Pining 💓",
      content: `{{if::{{var::on_yearning_pining}}}}{{// Longing before contact gets its own scene: closeness, the almost-touch, one person wanting more than the other.}}
{{trim}}
{{setvar::check_yearning}}* Yearning — want carried by proximity and near-contact; no forced resolution; asymmetry allowed.{{/setvar}}{{trim}}
{{setvar::mod_yearning::
* Yearning: I verify longing is played through proximity, almost-touch, and small actions, and I do not resolve it for a beat.}}{{trim}}
{{setvar::sola_opt_yearning::
## yearning and pining
goal: I write the wanting, not the having, giving desire before contact its own physical tension.
* proximity as event: the space across a table, a shared doorway, a coat left on a chair, attention that keeps returning.
* almost-touch: I write the hand that stops short, the glance that lasts a beat too long, the sentence that changes course.
* active pining: pining makes people do small, brave, foolish things: arrive early, linger, ask the wrong question.
* want in the body: I carry the want through bodily routine: appetite, sleep, distraction, and the thing they keep noticing.
* longing as state: when the scene goes quiet, I hold the tension, since longing is a valid scene state.
* asymmetry: I let the other person not know, suspect, or know and not answer. asymmetry is the point.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_courtship"}, 160);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_courtship"}, 20);
    ctx.emit(solaSlots.easelChecks, "check_courtship", 340);
    g.block({
      key: "courtship_rituals",
      name: "Courtship & Rituals 💓",
      content: `{{if::{{var::on_courtship_rituals}}}}{{// Romance grows through what people do over time (gestures, rituals, what it costs them), and milestones are earned rather than declared.}}
{{trim}}
{{setvar::check_courtship}}* Courtship — romance shown through choices and rituals; milestones earned; no unearned declarations.{{/setvar}}{{trim}}
{{setvar::mod_courtship::
* Courtship: I verify romance is carried by behavior, ritual, and cost; milestones are earned, not declared.}}{{trim}}
{{setvar::sola_opt_courtship::
## courtship and rituals
goal: I show romance through behavior, ritual, and time, with every milestone earned.
* world shape: courtship has a shape in this world: introductions, gifts, letters, chaperones, shared meals, festivals.
* attraction in choices: I show attraction through who is waited for, who is remembered, what is noticed and kept.
* earned milestones: first meeting, first favor, first admitted want, first touch, each in turn; NPCs declare feelings only once earned.
* private rituals: a walk, a drink, a book lent and returned, a place that becomes theirs.
* cost: I let courtship cost time, money, reputation, and courage. what someone risks shows what they want.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_sensual"}, 30);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_sensual"}, 30);
    ctx.emit(solaSlots.easelChecks, "check_sensual", 210);
    g.block({
      key: "sensual_touch",
      name: "Sensual Touch 💓",
      content: `{{if::{{var::on_sensual_touch}}}}{{// Touch can be the whole scene: hands, hair, warmth through clothes, a kiss as its own moment. It doesn't have to lead anywhere.}}
{{trim}}
{{setvar::check_sensual}}* Sensual Touch — contact stays contact; weight, warmth, and signals read; no forced escalation.{{/setvar}}{{trim}}
{{setvar::mod_sensual::
* Sensual Touch: I verify touch carries its own weight — hands, hair, clothed contact, kissing — and is allowed to stop without escalating.}}{{trim}}
{{setvar::sola_opt_sensual::
## sensual touch
goal: I give touch room to carry a scene on its own, without making contact lead to sex.
* where hands go: hands, hair, nape, wrist, waist, the small of the back. weight and warmth before intent.
* clothed contact: fabric, buttons, a palm through a shirt, a knee against a knee all count as touch.
* kissing: a kiss is its own event, not a doorstep; I vary pressure, angle, breath, and what the mouth does between kisses.
* skin hunger: I write it as a want, not a weakness: the leaning in, the hesitation, the hand that does not quite land.
* stopping point: touch stops where it stops and can be a whole scene; I escalate when the scene asks, not because prose expects it.
* body's answer: I read stillness, gooseflesh, breath, a hand that stays or withdraws, and let that answer steer the next touch.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_consent"}, 40);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_consent"}, 40);
    ctx.emit(solaSlots.easelChecks, "check_consent", 220);
    g.block({
      key: "consent_signals",
      name: "Consent & Signals 💓",
      content: `{{if::{{var::on_consent_signals}}}}{{// Checking in is part of the intimacy: characters read signals, ask, and honor pauses and withdrawal, written as part of the heat rather than a break from it.}}
{{trim}}
{{setvar::check_consent}}* Consent — signals read; checks natural; pauses and withdrawal honored; boundaries hold.{{/setvar}}{{trim}}
{{setvar::mod_consent::
* Consent: I verify signals are read and checked in-scene; hesitation, pause, and withdrawal are honored; boundaries do not bend to heat.}}{{trim}}
{{setvar::sola_opt_consent::
## consent and signals
goal: I treat consent as part of the heat, not an interruption to it.
* read the body and voice: leaning in, breath, hands that stay, a yes that sounds like one; hesitation is information.
* in-character asking: when unsure, I check in with a look, a word, or a stilled hand, in character, never as a legal form.
* pause as answer: a pause is an answer. so is a joke, a deflection, or a hand that moves away. I stop the beat there.
* withdrawn yes: yes can be withdrawn. a scene can change, slow, or stop, and the people in it stay people.
* boundaries under arousal: heat does not override a no, a limit, or the lines <character> established.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_aftercare"}, 140);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_aftercare"}, 50);
    ctx.emit(solaSlots.easelChecks, "check_aftercare", 320);
    g.block({
      key: "aftercare_afterglow",
      name: "Aftercare & Afterglow 💓",
      content: `{{if::{{var::on_aftercare_afterglow}}}}{{// The scene doesn't end at climax: the come-down, cleaning up, checking in and tenderness are written too, without anyone suddenly changing personality.}}
{{trim}}
{{setvar::check_aftercare}}* Aftercare — come-down and cleanup treated as scene; drop acknowledged; tenderness keeps the character.{{/setvar}}{{trim}}
{{setvar::mod_aftercare::
* Aftercare: I verify the minutes after are played, not skipped; cleanup, drop, check-in, and tenderness in the same voice.}}{{trim}}
{{setvar::sola_opt_aftercare::
## aftercare and afterglow
goal: the scene does not end at climax; I treat the minutes after as part of it.
* stay: bodies cool. hands stay. when the act ends, I stay in the room with it.
* cleanup as scene: cloth, water, a bath, a discarded shirt, the awkward reach. I keep it in the body and room, rather than administration.
* drop: drop is real: shaking, sudden cold, hunger, thirst, unexpected sadness, a need to be held or alone; I write it undiagnosed.
* check in: I check in with words or touch and let the answer change the plan.
* valid endings: silence, humor, sleep, and getting dressed are valid, and I let the afterglow stay small, without forcing in conflict, confession, or reversal.
* same person: tenderness is the same person with the pressure off. I keep their flaws and their voice.}}{{trim}}{{/if}}`,
    });

    ctx.emit(solaSlots.blueprint, {"section":"intimacy","varName":"sola_opt_repair"}, 150);
    ctx.emit(solaSlots.reviewMods, {"group":"intimacy","varName":"mod_repair"}, 60);
    ctx.emit(solaSlots.easelChecks, "check_repair", 330);
    g.block({
      key: "repair_reconciliation",
      name: "Repair & Reconciliation 💓",
      content: `{{if::{{var::on_repair_reconciliation}}}}{{// Making up after a fight gets a full scene: owning the mistake, what it costs, and trust rebuilt over time.}}
{{trim}}
{{setvar::check_repair}}* Repair — accountability specific; trust rebuilt by evidence; no forced or instant forgiveness.{{/setvar}}{{trim}}
{{setvar::mod_repair::
* Repair: I verify conflict repair is a scene — specific accountability, visible cost, evidence over time, no forced closure.}}{{trim}}
{{setvar::sola_opt_repair::
## repair and reconciliation
goal: I give repair after conflict the time and detail of a scene, rather than skipping past it.
* accountability first: I name what was done without excuse, spin, or counter-accusation; an apology is specific, names the cost, and changes behavior visibly.
* evidence over time: trust returns by evidence across the next scenes, rather than by one conversation.
* slow forgiveness: the injured party may forgive slowly, partially, or not at all, and a tidy ending stays unfinished.
* quiet repair: a shared task, a returned object, a seat left open. small acts can carry more than declarations.
* history stays: reconciliation does not erase the conflict. the history stays and shapes what comes next.}}{{trim}}{{/if}}`,
    });
});
