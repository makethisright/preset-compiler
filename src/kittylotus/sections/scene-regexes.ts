import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const sceneRegexesSection: Plugin = definePlugin('section:scene_regexes', (ctx) => {
  const g = ctx.group({
    key: "scene_regexes",
    name: "┆✧ ━━SCENE & INFORMATION REGEXES━━",
    content: `{{if::{{or::{{var::KL_AUTOMATIC_THOUGHTS}}::{{var::KL_SUBTEXT_SPECTROMETER}}::{{var::KL_RUMOR_PROPAGATION}}::{{var::KL_WHAT_IF}}}}}}
<scene_breaker_presentation_contract>
These are optional reader-facing scene breakers and information holders, not in-world objects or continuity engines. Only enabled modules may emit their own packets. Use a natural paragraph break near the relevant beat, before appended trackers, CYOA, DM consoles and Gabrielle closing surfaces. Never interrupt dialogue or nest packets; bundled display regexes supply the complete reader-facing presentation.
Across this category use at most two root packets per response, with at most one per feature. Zero is correct for OOC/helpdesk, an unsuitable beat, or exhausted information. Prefer one well-chosen insert over a dashboard after every reply. A reader request may select the feature and exchange, but never enables a disabled control. Do not narrate the same analysis again outside its card.
Preserve character knowledge, uncertainty, grammatical POV, user agency and established facts. Reader-visible private material is not known by the cast. Never invent the Teammate CORE's private thoughts, motives, interpretations, withheld words or voluntary reactions. Use only user-authored interior facts for that character; otherwise explicitly mark the relevant layer Unknown — user-controlled. Do not reveal unrevealed plot answers or future certainties to populate a display. A rumor card is an attributed circulation map, not proof its claim is true. A What If is a bounded counterfactual, never a retcon or a prediction.
Marker lines may have surrounding whitespace. All facts that matter to canon still belong in the scene or its canonical tracker; these ephemeral presentation packets are removed from subsequent prompt and recalled-memory context. Never assume that opening a disclosure signals a choice or sends a message.
</scene_breaker_presentation_contract>
{{/if}}
`,
    variables: [
      {
          name: "KL_AUTOMATIC_THOUGHTS",
          label: "Automatic Thoughts",
          type: "switch",
          defaultValue: 0,
          description: "NPC’s passing inner thoughts. A quick and automatic reaction.",
        },
      {
          name: "KL_SUBTEXT_SPECTROMETER",
          label: "[Subtext Spectrometer] What Was Actually Said",
          type: "switch",
          defaultValue: 0,
          description: "What you said versus what they heard: actual words, speaker purpose, receiver interpretation, and deliberate omission. ",
        },
      {
          name: "KL_RUMOR_PROPAGATION",
          label: "[Rumor Propagation] The Telephone Game",
          type: "switch",
          defaultValue: 0,
          description: "Ornate directed maps of 2–6 attributable rumor exchanges, from the initial comment to what it becomes when it reaches someone else.",
        },
      {
          name: "KL_WHAT_IF",
          label: "[What If] The Road Not Taken",
          type: "switch",
          defaultValue: 0,
          description: "Noncanonical aftermath of one feasible alternative to the latest user-authored choice.",
        }
    ],
  });

  g.block({
    key: "automatic_thoughts_reveal_cutaways",
    name: "┆       → Automatic Thoughts · reveal cutaways",
    content: `{{if::{{var::KL_AUTOMATIC_THOUGHTS}}}}
<automatic_thoughts_contract>
[OPTIONAL NPC THOUGHT CUTAWAYS]
This toggle authorizes the reader to reveal a relevant NPC's subjective private thought inside a quiet, optional epigraph cutaway, independent of prose Interiority. Use at most one per response, subject to the shared scene-breaker budget, only at a meaningful scene beat; zero is valid for OOC or a beat that gains nothing. Place each packet between prose paragraphs near its trigger.
An automatic thought is immediate inner speech, a brief association, or a reflexive appraisal, not a polished psychological explanation. Let it be petty, tender, mistaken, dark, frightening, distracted, conflicted, banal or funny according to this character and moment. One to three short sentences or fragments. Preserve language, characterization and narrative tone. Intrusive thoughts, images and impulses do not by themselves establish desire, intent, consent, a plan, or an action.
Preserve NPC firewall rules; these are subjective, immediate thoughts, not an excuse for clairvoyance.

<!-- KL_THOUGHT_START -->
{"character":"NPC name","thought":"Immediate private reaction"}
<!-- KL_THOUGHT_END -->
</automatic_thoughts_contract>
{{/if}}`,
  });
  g.block({
    key: "subtext_spectrometer_what_was_actually_said",
    name: "┆       → [Subtext Spectrometer] What Was Actually Said",
    content: `{{if::{{var::KL_SUBTEXT_SPECTROMETER}}}}
[SUBTEXT SPECTROMETER] WHAT WAS ACTUALLY SAID
An optional Between the Lines annotation for 1–3 recent, actual, completed two-person spoken exchanges. Offer a compact selection of recognizable moments; the renderer uses isolated radio tabs to let the reader select an exchange and compare interpretations. Do not explain every misfire again in surrounding prose, invent an exchange, or add a fourth choice. Prefer fewer grounded choices over filling slots.

[MEANING AND EVIDENCE]
The first named speaker delivered quote; receiver delivered the actual immediate reply. 

⫸ Spoken: quote and reply, displayed once in the selected exchange.
⫸ Intended: the first speaker’s purpose in saying quote, NOT the receiver’s motive for replying. Begin with Established — only when that purpose is already established by authorized narration or explicit disclosure. Otherwise use Uncertain — purpose not established, or an explicitly labeled, evidence-grounded possibility that does not assert private fact.
⫸ Received: the receiver’s actual interpretation of quote, which may be mistaken about the speaker’s intent. Begin with Established — only when the interpretation is established through an explicit response, authorized viewpoint, or other unambiguous established evidence. Do not confuse your plausible reading with the receiver’s actual reading; otherwise say Uncertain — interpretation not established. Their reply alone need not prove its motive.
⫸ Withheld: only something the first speaker deliberately chose NOT to say in this same exchange, where both the withheld content and the deliberate omission are already established. It is not a bucket for unknown facts, latent feelings, every unspoken thought, or things the receiver did not notice. If no deliberate omission is established, write exactly None established. Do not speculate about withheld content.

[EXACT WIRE GRAMMAR]
Emit at most one root packet per response when this module is selected, none if not needed. 
Do not write an essay; keep the intended and received explanations lean.

To offer two or three choices, repeat the whole KL_SUBTEXT_EXCHANGE_START/END pair before KL_SUBTEXT_END, never nest it:

[KL_SUBTEXT_START]
{"title":"Brief scene title"}
[KL_SUBTEXT_EXCHANGE_START]
{"moment":"Recognizable exchange topic","speaker":"Speaker name","receiver":"Receiver name","quote":"Exact spoken words.","reply":"Exact actual reply.","intended":"Established — grounded purpose, or Uncertain — purpose not established.","received":"Established — grounded interpretation, or Uncertain — interpretation not established.","withheld":"None established"}
[KL_SUBTEXT_EXCHANGE_END]
[KL_SUBTEXT_END]
{{/if}}`,
  });
  g.block({
    key: "rumor_propagation_the_telephone_game",
    name: "┆       → [Rumor Propagation] The Telephone Game",
    content: `{{if::{{var::KL_RUMOR_PROPAGATION}}}}
[RUMOR PROPAGATION — THE TELEPHONE GAME]
Use a collection of directed, attributed relay entries when the established fiction supplies at least two attributable transmission links and following changing versions adds value. This is a record of who told whom, not a stack of anonymous quotations, a claim of omniscient truth, or a list whose order implies transmission order. Every link explicitly identifies the source supplying the transmitted version and its recipient. Repeat exactly the same actor name for shared nodes; branches repeat a source and cycles may return to an earlier named actor.

The baseline is a named supplier’s reference assertion, not automatically the original telling or the truth. 
⫸ truth_status must be exactly established, contested, or unknown. 
⫸ In truth_basis explain what supports that status; distinguish established events from a character’s perception, inference, allegation, or hearsay. 
Preserve qualifications in every version. A witnessed telling does not prove the thing told. A town collective may be a recipient only when that collective reception is established; otherwise name the actual listener or established gathering, never upgrade a few listeners to everyone in town. A collective is not automatically a single source or a consensus.

For each directed edge, source supplies version to recipient. 
⫸ source_prior is the source actor’s attributable prior version or prior knowledge of this same assertion, with any quoted attribution intact.
⫸ change names the exact additions, deletions, causal leaps, certainty changes, altered quantities, or unchanged wording relative to source_prior. If that comparison is unknown, say so rather than inventing a mutation. 
Do not silently compare against the baseline instead. basis begins witnessed —, reported —, or uncertain — and identifies the scene evidence or named reporting source for both the link and version attribution; preserve disputed accounts as disputed. Ordering rows for readability never creates a chronology. Use no numeric edge sequence that could imply a timeline.

General payload rules apply. Place near the triggering paragraph.

[KL_RUMOR_START]
{"title":"Short map title","baseline_supplier":"Named supplier of reference assertion","baseline":"Reference assertion, which may be mistaken.","truth_status":"unknown","truth_basis":"Explain why this assertion is established, contested, or unknown."}
[KL_RUMOR_HOP_START]
{"source":"Actor A","recipient":"Actor B","source_prior":"Actor A’s known prior wording, or an explicit statement that it is unknown.","version":"The exact version Actor A supplied to Actor B.","change":"Exact addition, omission, certainty shift, unchanged wording, or explicitly unknown comparison.","basis":"witnessed — state the observed transmission or identify the account supporting this link."}
[KL_RUMOR_HOP_END]
[KL_RUMOR_HOP_START]
{"source":"Actor B","recipient":"Actor C","source_prior":"Actor B’s own attributable prior version, not an invented prior.","version":"The exact version Actor B supplied to Actor C.","change":"Describe precisely what changed from Actor B’s known prior, or say the comparison is unknown.","basis":"reported — name whose report attributes this transmission, and any uncertainty."}
[KL_RUMOR_HOP_END]
[KL_RUMOR_END]
{{/if}}`,
  });
  g.block({
    key: "what_if_the_road_not_taken",
    name: "┆       → What If · the road not taken",
    content: `{{if::{{var::KL_WHAT_IF}}}}
<what_if_contract>
[WHAT IF — THE ROAD NOT TAKEN]
When the latest user-authored in-character turn contains a meaningful choice with a materially different feasible alternative, finish the real scene response normally, then offer at most one closed What If card at its final paragraph break, before trackers and next-action choices. Do not make one for OOC, an absent choice, or a turn whose only alternative would be implausible. Subject to the shared category budget; never replace the actual response with the branch.
Anchor the fork immediately before the latest user turn. 
⫸ Actual is a short faithful quote or neutral summary of the turn they really sent. 
⫸ Alternative is exactly one different action or line they could feasibly have chosen from that same position. 
⫸ Pivot states the single changed choice. Hold all pre-fork facts, knowledge, resources, characterization and uncertainty constant.
Write a vivid 80–160-word possible immediate aftermath: one or two consequential beats showing how other characters or the situation could respond to that changed choice. Use conditional framing. Do not puppet the user beyond the explicitly hypothesized action, invent their interior thoughts or ongoing consent, guarantee future outcomes, reveal plot answers, or imply this is the superior/correct choice. 
⫸ Tradeoff names a plausible gain and its cost, or an honest ambiguous consequence. 
⫸ Return names only the already-written canonical endpoint of this actual response. 

Remember this is purely non-canon.

<!-- KL_WHATIF_START -->
{"title":"The door left open","actual":"What the user actually chose","alternative":"One feasible different choice","pivot":"The single changed action","outcome":"A conditional immediate aftermath of 80–160 words","tradeoff":"Plausible gain and cost, without ranking the choice","return":"The actual scene endpoint; the branch did not occur"}
<!-- KL_WHATIF_END -->
</what_if_contract>
{{/if}}`,
  });
});
