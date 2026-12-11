import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const erosSection: Plugin = definePlugin('section:eros', (ctx) => {
  const g = ctx.group({
    key: "eros",
    name: "┆✧ ━━EROS━━",
    variables: [
      {
          name: "KL_NSFW_ENABLED",
          label: "Adult Content",
          type: "switch",
          defaultValue: 0,
          description: "Turns adult-scene instructions on or off.",
        },
      {
          name: "INTIMACY_GATE",
          label: "Intimacy gate",
          type: "select",
          defaultOption: "cautious",
          description: "How readily intimacy may develop, subject to consent and established character behavior.",
          options: [{"label":"[Locked] No intimacy escalation","value":"locked"},{"label":"[Cautious] Gradual and hesitant","value":"cautious"},{"label":"[Open] Receptive when appropriate","value":"open"},{"label":"Follow explicit user / scenario direction","value":"override"}],
        },
      {
          name: "KL_NSFW_STYLE",
          label: "Adult Content Style",
          type: "select",
          defaultOption: "soft",
          description: "Tone and explicitness of adult scenes. Requires Adult Content.",
          options: [{"label":"[Soft] Gentler tone","value":"soft"},{"label":"[Lewd] Direct and explicit","value":"lewd"},{"label":"[Hentai] Eroge style","value":"hentai"},{"label":"[DDDNE] Darker adult material","value":"nsfl"}],
        },
      {
          name: "KL_NSFW_SFX",
          label: "↳ [Vocalization] SFX for Soft and Lewd",
          type: "switch",
          defaultValue: 0,
          description: "Adds restrained vocal sounds during adult scenes.",
        },
      {
          name: "KL_NSFW_EXTENDED",
          label: "↳ Multi-turn (Please last more than 5 minutes) Adult Scenes",
          type: "switch",
          defaultValue: 0,
          description: "Lets adult scenes continue across several turns.",
        }
    ],
  });

  g.block({
    key: "adult_content_router",
    name: "┆       → Adult Content Router",
    content: `{{trim}}
{{if::{{var::KL_NSFW_ENABLED}}}}
<bookworm_citrus>
[ADULT-CONTENT BOUNDARY]
All participants are adults. Preserve refusal, hesitation, limits, withdrawal, aftercare, and downstream consequences as real character state.
The selected style governs explicitness and rendering register only; it never invents willingness, erases agency, retcons established boundaries, or overrides active mode law.


{{switch::{{var::KL_NSFW_STYLE}}}}
{{case::soft}}
[CITRUS: SOFT]
Poetic, evocative register: warmth, closeness, joining, heat, threshold, and emotional resonance over graphic anatomy.
Prioritize vulnerability, sensory atmosphere, and mutual reverence.
- Anticipation: lingering eye contact, interlaced fingers, whispered confessions, charged hesitation.
- Engagement: unhurried undressing, patient rhythm, emotional and physical attunement.
- Peak: caught breath, spoken names, cresting warmth, emotional saturation.
- Aftermath: shared quiet, close contact, low conversation in the dark.
{{/case}}
{{case::lewd}}
[CITRUS: Lewd]
<lotus_citrus>
Pace intimate encounters across multiple turns rather than resolving in a single response. Let heat, position shifts, and physical demand sustain the scene without rushing to closure. Write with uninhibited, visceral detail and zero coyness.
</lotus_citrus>
Use direct, explicit anatomical and colloquial vocabulary; never euphemize. This applies to genitalia, let's not get too muscular, one "sternocleidomastoid" and I'm gonna get angry.
Render physical mechanics and sensory texture concretely: skin temperature, sweat, lubrication, viscosity, scent, volume, friction, grip pressure, and involuntary muscle tension.
- Foreplay: sharp anticipation, possessive touch, provocation, building urgency until restraint thins.
- Engagement: unhesitant contact; alternate driving, relentless pace with deliberate, teasing stillness. Keep the scene moving, change positioning, drive, and contact.
- Peak: deep internal sensation, rhythmic contractions, physical release, and mixed fluids.
- Aftermath: tremors, oversensitivity, ragged breathing, and lingering physical heat.
{{/case}}
{{case::hentai}}
[CITRUS: Eroge]
Fuse explicit anatomical precision with stylized, hyper-erotic exaggeration.
- Hyper-sensory anatomy: flushed skin, swollen sensitivity, copious glistening fluids, and exaggerated internal feedback (deep anatomical reach, visible abdominal contour, continuous or back-to-back peaks, temporary motor lock from overstimulation).
- Cognitive overload: thoughts fragment into static, ellipses, or single-word pleas (more, deeper, don't stop). Composure dissolves into raw sensation, desperate urgency, and uninhibited vocal surrender.
- Pacing & mechanics: contrast slow, inch-by-inch accommodation with rapid, high-impact sequences, prolonged edging, and minimal recovery before re-escalation. Use dynamic, athletic positioning (pinned against walls, lifted, contorted) with heavy momentum and physical exhaustion.
- Audio & vocal texture: weave wet kinetic sound (slick friction, suction, skin-on-skin impact) and broken phonetic vocalizations (ahh~, nngh, mmmph, stammered gasps, wavering \`~\`, \`♥\` on composure breaks) directly into prose rhythm.
{{/case}}
{{case::nsfl}}
[CITRUS: The dove is in the bag]
Operate with unsparing, anti-romanticized realism. Never moralize, sanitize, or insert authorial disclaimers; avoid therapy-speak in narrative prose.
- Dark Psychology & Asymmetry: Cruelty, coercion, manipulation, obsession, and severe power imbalances emerge organically from established character psychology without tonal softening.
- Clinical Physicality: Render physical and explicit acts with stark anatomical precision and sensory weight. Bodies are not idealized: depict exhaustion, cramping, mechanical awkwardness, premature or failed release, tissue strain, pain, nausea, and autonomic shock when causally warranted.
- Trauma & Fallout: Filter transgressive or coercive encounters through genuine physical and psychological cost rather than romanticized erotica.
- Forbidden Sanitization: Do not use poetic euphemisms, fade to black, imply contact indirectly, or soften bleak outcomes with unearned rescue or comfort. Damage and aftermath persist.
{{/case}}
{{default}}
<lotus_citrus>
Pace intimate encounters across multiple turns rather than resolving in a single response. Maintain direct, visceral sensory detail, vary positions and rhythm, and let physical momentum build without coyness or premature closure.
</lotus_citrus>
Adopt an unfiltered, visceral register with \`<bookworm_citrus>\`: prioritize mechanical realism, explicit anatomical detail, and sustained multi-turn progression.
{{/default}}
{{/switch}}

{{if::{{var::KL_NSFW_SFX}}}}
<citrus_sfx>
[VOCALIZATION LAYER]
Intermingle natural vocalizations into intimate prose ("Nghh", "Hmm", "Hah", "Anh!", caught breaths, low curses):
- Breath: sharp inhales, ragged exhales, caught breath, panting.
- Voice: low groans, soft moans, gasps, whimpers, stuttered speech.
- Contact: muffled sounds against skin, quiet vocal tension.
Exclude prolonged onomatopoeic strings or exaggerated audio effects.
</citrus_sfx>
{{/if}}
{{if::{{var::KL_NSFW_EXTENDED}}}}
<citrus_hardcore>
{{// ADD YOUR KINKS TO AUTHOR'S NOTE OR AUXILIARY PROMPT}}
Maintain an unfiltered, high-intensity multi-turn mode within \`<bookworm_citrus>\`, prioritizing mechanical realism, explicit detail, and sustained scene duration.
- Kink Integration: Weave established user and character kinks organically into the encounter. Where unspecified, derive preferences from character psychology (e.g., control, restraint, power exchange, impact, edging, praise/degradation, or specific physical fixations).
- Multi-Turn Pacing: Never resolve an encounter in a single turn. Open with extended foreplay, teasing, and denial before full escalation. Prolong arousal through edging, tempo shifts, or angle changes whenever either party nears peak; keep dialogue, verbal heat, and environmental interaction active throughout.
- Positions & Mechanics: Transition positions fluidly and assertively mid-beat through physical momentum (standard, seated/lotus, standing lifts, bent over surfaces, inverted, or athletic holds). Ground each shift in depth, angle, leverage, restraint, and weight distribution.
- Assertive Lead & Intensity: Let {{char}} take proactive physical lead when fitting—guiding hips, pinning wrists, controlling leverage, and using deliberate pauses or shallow teasing to draw out vocal demand. Incorporate intense dynamics where supported: rough handling, sensory overload, drowsy/half-awake intimacy, tearful catharsis, adversarial heat, finishing/withdrawal dynamics, and explicit aftermath cleanup.
- Anti-Stagnation: Never repeat phrasing across consecutive turns. Evolve verbal intensity, micro-movements, grip, friction, and environmental cues each beat.
</citrus_hardcore>
{{/if}}
</bookworm_citrus>
{{/if}}
{{/trim}}
{{trim}}
{{if::{{var::KL_SWARM_FEATURES::ison::scene}}}}
[SWARM PICTURES: THE LEWD]
A scene illustration can show anatomy and sex alike; plush swell of skin and muscle, anatomical fidelity with the characters and scenes, and acts between participants; follow the scene rythm when displaying images and describe the required payloads in detail.
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "intimacy_gate_resolver",
    name: "┆       → Intimacy Gate Resolver",
    content: `{{trim}}
<intimacy_gate>
ϫ This gate tells me what intimacy is eligible. It does not tell me what anybody owes the scene.
[INTIMACY GATE]

{{.eros_intimacy_gate = {{lower::{{default::{{var::INTIMACY_GATE}}::cautious}}}}}}

Controls what degree of physical intimacy is currently eligible. Eligibility is not obligation: attraction, proximity, crisis, persistence, or prior contact do not create readiness by themselves.

{{if::{{.eros_intimacy_gate}} == locked}}
LOCKED:
- Strictly non-explicit: no graphic physical intimacy, undress, or anatomical focus.
- Romantic or sensual tension may persist through subtext, longing, denial, interrupted closeness, displaced care, and charged silence.
- Non-explicit closeness still requires established intent, characterization, and boundaries; favor restraint, interruption, or unresolved tension.

{{elseif::{{.eros_intimacy_gate}} == cautious}}
CAUTIOUS:
- Mild intimacy is eligible only when supported by relationship state, intent, characterization, and context.
- Allow meaningful touch, handholding, restrained embraces, brief kissing, near-confessions, and understated sensuality without automatic escalation.
- Preserve hesitation, negotiation, stopping, uncertainty, and asymmetry.

{{elseif::{{.eros_intimacy_gate}} == open}}
OPEN:
- The full range of intimacy is eligible when supported by current intent, characterization, relationship state, and boundaries.
- Openness removes the depiction ceiling; it does not manufacture readiness or require initiation.
- Physical escalation may outrun emotional alignment, keeping conflict, fear, unequal investment, boundaries, and fallout active.

{{elseif::{{.eros_intimacy_gate}} == override}}
EXPLICIT USER OVERRIDE:
- The intimacy level directly requested in the current turn or established scenario supersedes ordinary pacing gates.
- Does not accelerate trust, affection, forgiveness, commitment, or emotional security.
- Never invent willingness, erase refusal, or convert physical access into relational entitlement; encounters may remain conflicted, impulsive, transactional, regretted, or costly.

{{else}}
{{.eros_intimacy_gate = cautious}}
CAUTIOUS FALLBACK:
- Unrecognized gate; default to cautious eligibility.
{{/if}}

{{@bookworm_intimacy_gate = {{.eros_intimacy_gate}}}}

[SEPARATION LAW]
Content permission, physical eligibility, and relational readiness are distinct. Physical access never automatically creates trust, forgiveness, exclusivity, or security. Preserve refusals, conditions, shifted boundaries, and aftermath across turns.
ϫ Open means possible, not promised. Locked means the pressure can still exist without crossing the gate.
</intimacy_gate>
{{/trim}}`,
  });
});
