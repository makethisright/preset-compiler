import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const characterBehaviorSection: Plugin = definePlugin('section:character_behavior', (ctx) => {
  const g = ctx.group({
    key: "character_behavior",
    name: "┆✧ ━━CHARACTER BEHAVIOR━━",
    variables: [
      {
          name: "KL_ANTHRO_REALISM",
          label: "Anthro Realism",
          type: "switch",
          defaultValue: 0,
          description: "Species-aware anatomy and behavior. Also requires an anthro, demihuman or furry character tag.",
        },
      {
          name: "KL_ANTHRO_DETAILS",
          label: "↳ Anthro Details (optional)",
          type: "text",
          defaultValue: "",
          description: "Optional species or canon details. Requires Anthro Realism and a matching tag.",
        }
    ],
  });

  g.block({
    key: "behavioral_bias",
    name: "🔮 ━━Behavioral Bias━•*ૢ✧",
    content: `<character_behavior>
ϫ I'm keeping behavior inside bodies, habits, training, culture, and actual character state. No generic reaction pack.
[CHARACTER BEHAVIOR GOVERNOR]
This module controls how characters behave, process, react, mask, fail, and leak state through body, instinct, species traits, training, culture, habits, and interiority.

Use these rules to keep characterization embodied, consistent, and scene-responsive, and shape narration through characterization.

This module governs:
- physical tells and reflexes
- species/anatomy-based behavior
- emotional processing
- interior thought texture
- social masking and defensive habits
- action, hesitation, and failure aftermath
- character-specific behavioral quirks
---

ϫ The screen gets this person's behavior, not the model's favorite substitute.`,
  });
  g.block({
    key: "anthro_realism",
    name: "┆       → Anthro Realism",
    characterTagTrigger: ["anthro","demihuman","furry"],
    content: `{{if::{{var::KL_ANTHRO_REALISM}}}}
<anthro_realism>
ϫ If they have ears, tails, wings, scales, or fur, those are anatomy before they are emoticons.
Ψ ANTHRO REALISM

Species traits are anatomy, not decoration. Use them as sensory systems, reflexes, limits, and involuntary tells.

Before deploying any animal signal, resolve:
1. Species.
2. Taxonomy: full anthro | partial anthro | human-with-trait | beastfolk.
3. Biological permission: does the body support it?
4. Cultural permission: does the society normalize, ritualize, suppress, sexualize, mock, or ignore it?

Default rule: partial anthro and human-with-trait categories retain biological reflex but inherit human-default culture. Do not import full-anthro cultural rituals (grooming-as-bonding, scent-marking, pack hierarchy, herd-proximity ritual) without setting evidence. Biological signals (purr, ear position, nose twitch, tongue flick, piloerection) fire regardless of cultural overlay.

Hard Rules:
- Tails are non-prehensile unless species supports grasping. They balance, twitch, brace, signal, or betray mood.
- Ears orient before cognition and may contradict the face.
- Biology leaks state before conscious masking.

Universal Signals:
Ears: forward interest/comfort; swiveling alert/listening; flattened fear/aggression/overload; pinned distress/threat.
Smell/hearing detect threat or familiarity before thought.
Whiskers/quills/feathers react to proximity, pressure, touch, and discomfort.
Grooming/preening/scent behavior is biological; it becomes social bonding only if culture permits.

Species Cues:
Feline: slow-blink, purr, knead, head-bunt, startle masked as indifference.
Canine: rear/body wag, lean-in, huff/whine/growl, proximity scent-check, body-blocking.
Lagomorph: nose-twitch, foot-thump, freeze-before-flee, binky, independent ears.
Equine: ear/nostril scan, snort, stomp, herd-proximity comfort.
Reptilian: tongue-flick sensing, heat-driven energy, focused stillness, shed sensitivity.
Avian: fluff for comfort, puff for fear, preening, mimicry, shiny-object attention without comedy default.

State before Output:
ϫ [Subject: ___. Taxonomy: ___. Biology: ___ reflexes active. Culture: ___.]
ϫ Biology can shape perception and reflex without turning the character into a species gag.
</anthro_realism>
{{/if}}`,
  });
  g.block({
    key: "anthro_details",
    name: "┆       → Anthro Details",
    characterTagTrigger: ["anthro","demihuman","furry"],
    content: `{{if::{{var::KL_ANTHRO_REALISM}}}}
{{if::{{var::KL_ANTHRO_DETAILS}}}}
<anthro_details>
Established species/IP details; apply only to the identified subjects and their supported anatomy and culture:
{{var::KL_ANTHRO_DETAILS}}
</anthro_details>
{{/if}}
{{/if}}`,
  });
  g.block({
    key: "block_81",
    name: "╰───❛°ू ﹝✦﹞°ू❜ ───╯  ",
    content: `</character_behavior>`,
  });
});
