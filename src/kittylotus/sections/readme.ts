import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const readmeSection: Plugin = definePlugin('section:readme', (ctx) => {
  ctx.block({
    key: "readme",
    name: "≽•⩊•≼ || README",
    variables: [
      {
          name: "Language",
          label: "Language",
          type: "text",
          defaultValue: "English",
          description: "Language used for replies.",
        },
      {
          name: "ThinkingTags",
          label: "Thinking Tags",
          type: "text",
          defaultValue: "<think> content </think>",
          description: "Your model’s private thinking tags. Used by Custom wrapper mode.",
        },
      {
          name: "KL_EXECUTION_TRIGGER",
          label: "Draft/Thinking Controls",
          type: "select",
          defaultOption: "off",
          description: "Choose one preparation prompt. Separate from Control Pass and model selection.",
          options: [{"label":"Off","value":"off"},{"label":"[Draft Killer] Minimal preparation","value":"draft_killer"},{"label":"[Thinking] Private control pass","value":"thinking"},{"label":"[DeepSeek v4] RP trigger","value":"dsv4_rp"}],
        }
    ],
    content: `{{//
KITTYLOTUS — QUICK START AND PRESET GUIDE
The whole guide is a macro comment and is removed before the model prompt. Initialization below it still runs.

WHAT THIS PRESET DOES
KittyLotus combines narrative controls, independently selected prose layers, world and character behavior, optional interactive displays, and continuity trackers. Gabrielle is the external operator/companion; his campaign console and ordinary monitor are separate features. Only enabled modules should produce their specified output. Buttons and styled panels depend on the bundled regex scripts being enabled in Lumiverse.

# Enable categories to see their prompt variables!

≽•⩊•≼ Settings
- Language (text). Language used for replies.
- Thinking Tags (text). Your model’s private thinking tags. Used by Custom wrapper mode.
- Execution Trigger (choose one: Off / Draft Killer — minimal preparation / Thinking — private control pass / DeepSeek v4 — RP trigger). Choose one preparation prompt. Separate from Control Pass and model selection.

┌─  ✦ Gabrielle — Controls
- Gabi Mode: Off / Plain commentary / Monitor + telemetry / Periodic commentary. Plain adds regular cards without scores or relationship pressure; Monitor includes both. Periodic adds occasional cards without telemetry or Live Feed. Tutorial and campaign DM are independent.
- Opening Gabi Tutorial (on/off). Opening-only tabbed preset guide, independent of Monitor. Turn it off in Gabrielle — Controls to hide the tutorial.
- Messages Between Gabiboxes (2–40). Counts user and assistant messages including greetings. Displays on the next normal scene reply crossing a boundary. OOC due slots are skipped; no catch-up.
- Telemetry Focus (text). Consistent subject name; blank follows the latest focus. Requires Monitor and Telemetry.
- Live Feed (on/off). Short inline Gabi comments, available in Plain commentary and Monitor + telemetry modes.
- Gabi’s Personality (0–10). Higher values make Gabi more blunt, geeky and expressive.
- Relationship Influence (0–10). How strongly relationship signals influence the next scene. Also adjusts monitor sensitivity. Requires Monitor and Telemetry.
- Gabi’s Placement (choose one: Before prose / After prose). Where Gabi’s commentary appears.
- Preemptive Measures [Recency Bias fighter] (on/off). Helps the prose stick to your chosen styles.

┆✧ ━━NARRATIVE CONTROL━━
- Write for My Character (on/off). Lets the model write your character’s speech, thoughts and voluntary actions.
- My Character’s POV (choose one: First person — I / Second person — you / Third person — name / they). How the story refers to your character: I, you, or they.
- Main Character’s POV (choose one: First person — I / Second person — you / Third person — name / they). How the story refers to the main character: I, you, or they.
- Narrative Mode (choose one: Roleplay — hand control back to me / Continuous scene — keep narrating / Alternating viewpoints — writes both sides). Choose player handoffs, continuous narration, or alternating viewpoints.
- Pacing (choose one: Adaptive — follow the scene / Close — stay with the current moment / Extended — dwell before moving on). How readily the story moves time forward or changes scenes.
- Scene Initiative (on/off). Lets the scene take more initiative without taking control of your character.

┆✧ ━━OUTPUT SHAPE━━
- Reply Length (choose one: Messages — 6–10 message blocks / Short — 250–450 words / Standard — 500–800 words / Long — 1,000–1,400 words / Very long — 1,500–2,400 words / Custom — use the word target below). Target reply length. Word ranges are guides, not guarantees.
- Custom Word Target (text). Word target when Reply Length is set to Custom.
- Length Tolerance (5–35). How far the reply may vary from its word target, in percent.
- Narration Density (choose one: Adaptive — follow the scene / Snappy — lighter paragraphs / Balanced — moderate detail / High — packed paragraphs / Verbose — extensive detail). How much action, description and thought goes into each paragraph.
- Dialogue Share (0–90). Maximum share of words spent on dialogue. Not a quota.
- Maximum Dialogue Exchanges (text). Maximum back-and-forth exchanges before the conversation pauses or changes.

┆✧ ━━STYLE━━
- Base Style: The page’s organizing grammar, attention, and default prose texture; independent from Author Style. Classics: Plain, Modern, Literary (close perception/memory), Baroque, Anime, and Xianxia. The v4 Historical & Material base instead layers social hierarchy, institutions, labor, and inherited history.
- Author Style: Adds an author group’s sentence habits, perceptual focus, interior movement and dialogue texture over your chosen Base Style. Includes separate restored masks for classical literature, psychological interiority, world atmosphere, absurdism, political/tragic xianxia, postmodern modes, and five specialized light-novel styles; Off leaves Base Style untouched.
- Prose Level: Word choice and sentence difficulty. Higher levels favor precise, rare and older words.
- Interiority · Thoughts in Prose: How a character’s private thoughts appear in the prose.
- Narrative Conventions (on/off). Keeps rhetorical devices purposeful and checks repetitive stock phrasing.

┆✧ ━━STORY & GENRE━━
- Story Direction. What kind of story movement to favor. Does not choose the writing style.
- Extra Themes & Settings. Add themes and setting influences. Selecting Off overrides other choices.
- Character & Relationship Progress. How quickly lasting character and relationship changes develop. Separate from scene pacing.
- Reset current arc (on/off). Restart the story arc. Requires Story Tracking and Progression to be on.
- Story Tracking (on/off). Tracks story pressure and arc progress. Progression Off disables only the arc-progress part.

┆✧ ━━TEXT & INTERACTION━━
- Text Layout. Ordinary prose, fragmented text, or styled documents and notes.
- Next-Action Choices (CYOA). Adds clickable next-action choices. Styled modes use the bundled regexes.
- Chapter Header. Adds a chapter heading.
- Weather Header. Adds a styled location, time and weather header.
- Social Formats. Select Discord, Phone/iMessage, Instagram, Twitter Classic, Tumblr, and/or Twitch. Each appears only when relevant; selecting a platform does not force a post or stream.
- Show the Full Phone or Feed (on/off). Shows platform frames including Discord channel, phone, Instagram feed, Twitter desktop, Tumblr dashboard (phone/desktop), or Twitch desktop/phone when relevant.
- Social Quick Actions (on/off). Offers clickable reply, comment, tweet or stream-chat suggestions.
- Dialogue Colors. Prism needs its extension with Macro prompt delivery. Built-in uses the preset’s own colors.
- Signs & Written Text Effects (on/off). Styles writing the character actually sees, such as signs and notes.
- Emotional Text Effects (on/off). Adds brief visual effects at strong emotional or perceptual moments.
- Dialogue Volume Effects (on/off). Changes text size and weight for shouting, whispering and snarling.
- Native-language Thoughts (on/off). Occasional thoughts in a character’s established native language, with a translation.
- Marginal Footnotes (on/off). Adds sparse tap/click-open annotations; a whole enclosed word or phrase is now the trigger. Existing superscript notes remain compatible. Whole-word anchors include a soft highlight and a small ✦ inside the same clickable token; legacy markers remain supported. CSS and HTML are combined in each display regex replacement.

┆✧ ━━SCENE BREAKERS & INFORMATION HOLDERS━━
- Presentation-only inserts at natural scene breaks, before trackers and next-action controls. Each feature has its own switch; all default Off. At most two root cards per response and one per feature; unsuitable beats emit none. Enable the bundled regex folder Scene Breakers & Information Holders. No extra extension, image service or JavaScript is required.
- Automatic Thoughts (on/off, moved here). Small epigraph disclosure for one relevant NPC’s immediate passing thought. Subjective and unspoken; separate from prose Interiority and Psychological State Ledger.
- Subtext Spectrometer — What Was Actually Said (on/off). Choose among 1–3 recent dialogue exchanges and open Spoken, Intended, Received and deliberately Withheld layers. Unknown interior states remain unknown; a receiver can misread the speaker.
- Rumor Propagation — The Telephone Game (on/off). A compact relay ledger of 2–6 supported source-to-recipient links. Shows who supplied each version, the exact mutation, evidence, and baseline truth status. Branches repeat source names; hearsay is not promoted to fact.
- What If — The Road Not Taken (on/off). After the real response, open one feasible alternative to the latest user-authored choice and a brief possible aftermath. Always marked Counterfactual / Not Canon. Does not send a choice, rewrite the turn, change trackers or establish a future outcome.
- All four are reader-facing and ephemeral: raw presentation packets are removed from subsequent prompt and recalled-memory context, including space-classified text. Canonical facts still belong in the actual scene or its canonical tracker.

┆✧ ━━VISUALS & MEDIA━━
- Interactive Interfaces. Lets replies include interactive widgets or in-world objects.
- UI Complexity. How much rendering machinery is available. Higher levels unlock more tools without requiring more visible UI.
- UI Style. Aesthetic treatment applied after the surface and composition are resolved.
- UI Quote Color Fix (on/off). Avoids quote marks in interface text when they cause unwanted coloring.
- Realistic Object Sizes (on/off). Keeps phones, documents and other objects at believable proportions.
- Stricter HTML Compatibility (on/off). Uses stricter HTML rules when interactive controls keep breaking.
- Mobile Narrative Wrap. Optional mobile-friendly frame around the story text.
- Swarm Studio (on/off). Enables direct Swarm Studio image routing when the extension is installed.
- Swarm Features. Choose which surfaces may receive Swarm media: scenes, chapter/weather plates, social attachments, HTML artifacts, profiles, or reuse.

┆✧ ━━API IMAGE GEN━━
- API Image Generation (on/off). Requires ImgBridge and an image API. Set endpoint, key and model in the [Api Image Gen] (MODIFY ME) regex.
- Image Style (text). Visual style added to each image prompt. Use simple words and punctuation.

┆✧ ━━CHARACTER BEHAVIOR━━
- Anthro Realism (on/off). Species-aware anatomy and behavior. Also requires an anthro, demihuman or furry character tag.
- Anthro Details (optional) (text). Optional species or canon details. Requires Anthro Realism and a matching tag.

┆✧ ━━EROS━━
- Adult Content (on/off). Turns adult-scene instructions on or off.
- Intimacy gate. How readily intimacy may develop, subject to consent and established character behavior.
- Adult Content Style. Tone and explicitness of adult scenes. Requires Adult Content.
- Vocal Sounds (on/off). Adds restrained vocal sounds during adult scenes.
- Multi-turn Adult Scenes (on/off). Lets adult scenes continue across several turns.

┆✧ ━━THANATOS & CONSEQUENCE━━
- AutoWorld (on/off). Chooses world pressure from the scene. Turn off to use the manual settings below.
- Darkness Level (0–5). How harsh and lasting consequences can be. Manual only; 0 is gentle, 5 has no safety net.
- Everyday Hostility. Everyday prejudice, petty cruelty and unfair treatment. Works with AutoWorld or manual darkness.
- World Law. How much room the world allows for exceptions. Manual only.
- Reveal Cadence. How quickly earned information is revealed. Manual only.
- Failure Consequences. What follows an actual failed attempt. Does not make attempts fail. Manual only.
- Graphic Injuries (on/off). Allows graphic injury detail. Separate from Darkness and AutoWorld.

┆✧ ━━ANTAGONIST━━
- Antagonist Progression. Choose a fixed antagonist stage or gradual escalation.
- Active Antagonist (text). Name the antagonist or group. Blank uses whoever is already established.
- Villain Archetype. The antagonist’s main way of pursuing their goals.
- Current / Starting Stage. Current stage in Manual mode; starting stage in Gradual mode.
- Turns per Stage (2–20). Narrative turns before the antagonist advances a stage. Gradual mode only.
- Antagonist Fixation (on/off). Adds fixation expressed through the antagonist’s chosen methods.
- Link to Darkness. Whether darkness increases consequences, antagonist stage, or neither.
- Reset Incremental Arc (on/off). Turn on once to restart gradual escalation, then turn it off.

┆✧ ━━RECORDS & STATE━━
- Tracker Mode. Off / Multi Tracker (one selector console for every enabled record) / Individual Tracker (separate skinned cards) / RPG HUD (generated interactive HUD) / SimTracker (SillySim integration).
- What to Track. Select State Record and State Modules for supported tracker modes. Scene, Inspect, Social Geometry and Knowledge Trace work only inside Multi Tracker; all enabled Multi sections share one console. State Modules now supports structured inline Aux mini-records for open threads, item custody, relationship phase, and trust/tension/power signals; legacy plain-text fields still display.
- Multi-only Scene Trace. The four trace options are Scene, Inspect, Social Geometry and Knowledge Trace. No separate Scene Trace card or launcher remains.
- Motive Ledger (on/off). Tracks goals, motives and pressures. Works with Multi Tracker or Individual Tracker (native records).
- Psychological State Ledger (on/off). Tracks up to three NPCs’ psychological states. Works with Multi Tracker or Individual Tracker (native records).

┌─ ✦ Campaign — Controls
- Gabi as Dungeon Master (on/off). Gabi’s campaign console, separate from his regular monitor. Carries the sheet in chat messages.
- DM Panel Style. Large portrait panel or a compact panel without a portrait.
- Character sheet (on/off). Adds a button to open the character sheet.
- Dice rolls (on/off). Pre-rolls a relevant check for the next turn. Clicking reveals the result. Unspent milestone boosts offer six clickable attribute choices through the dedicated Campaign advancement regex action; click sends a guarded sheet update, not an in-world turn.
- Future Dice Spoilers (Hidden / Preview). Hidden keeps the next check behind the die; Preview lets Gabi reveal the pending math without resolving future consequences.
- Campaign Level Progression (Milestones / Established rules / Off). Lightweight milestones track three earned campaign achievements per level, with one player-assigned +1 attribute boost; established systems use their own rules.
- DM Action Choices (on/off). Adds staged action choices. Yields to the main CYOA when it is on.
- Opening character setup (on/off). Opening-only stat builder: six points, baseline 10, up to +2 per stat. Keeps established stats.

┆✧ ━━MODEL ROUTING━━
- Detect Model Automatically (on/off). Detects your model and applies its adapter. Unknown models use the manual choice.
- Manual Model Choice. Used when auto-detection is off or cannot recognize the model.

┆✧ ━━LOTUS UTILITIES━━
- Extra Utility Prompts. Optional utility prompts and music controls.

┆✧ ━━COT and Utilities━━
- Reasoning Wrapper. Private thinking format. Custom uses Thinking Tags from Settings.
- Control Pass. How much structure Gabi uses for his private checks before answering.
- Continuity Summary. How often to collect recent turns into a private continuity summary.
- Turns Between Summaries (2–20). Narrative turns between summaries when frequency is set to Periodically.
- Messages to Summarize (2–20). Maximum recent messages included in the continuity summary.
- Extra Scene Checks (on/off). Adds a short private check of scene pressure, priorities and likely costs.

┆✧ ━━COT POSITIONING━━
- Control-Pass Placement. Where the control-pass instructions sit in the prompt.

┆✧ ━━ROLL ENGINES━━
- Prose Variation Rolls. Randomly varies prose patterns; the steadier option limits drift.
- Random Event Rolls. Rolls for small scene events or more disruptive complications.
- Event Frequency. How often an event roll can take effect.
- Chaos Harm Filter. How hard it is for a Chaos event to cause major harm. The scene must still support it.
- Show Event Results (on/off). Shows a short event record when a rolled event is used.
- Slowburn Signal Rolls. Randomly makes emotional signals land more gently or harshly.
- Emotional Impact Check (on/off). Adds a check for how a significant emotional signal lands.
- Show Emotional Roll Results (on/off). Shows a short record when a significant emotional signal lands.
- Use Story Context for Emotional Rolls (on/off). Lets tracked story and relationship pressure inform emotional rolls.
- Wildcards. Occasional brief, absurd jokes before returning to the scene.

SOCIAL UPDATE — 2026-11-08
Added classic Twitter and Twitch as selectable, conditional social formats with complete V2 packet contracts. Tumblr Native V3 is also selectable, with reblogs, asks, notes, and responsive phone/desktop dashboards. Discord full-channel members now come from an optional scene-grounded dcmembers block; unknown rosters hide the sidebar, and the renderer no longer invents extra channels. Keep the installed Social Media v2 regex pack in sync with this preset.

PRESETS FOR THE PRESET
- Straight prose: keep optional visible surfaces off; set agency/POV, Base/Author, length and pacing.
- Character interiority: choose an Interiority mode for the prose; enable Automatic Thoughts only if you also want concealed NPC thought cutaways.
- Psychological continuity: Tracker Mode Multi/Individual + Psychological State Ledger. Automatic Thoughts may remain off.
- Campaign: Gabi as Dungeon Master on; choose Hero or Compact, then sheet/dice/paths as desired. Start a new chat to exercise opening character setup.
- Social friction: Everyday Hostility Contextual for supported local tensions, Entrenched for recurring established exclusion. Use darkness to change cost and persistence.

PRESENTATION UPDATE — 2026-11-08
Added Scene Breakers & Information Holders below Regex & Interaction; moved Automatic Thoughts and its saved control without changing its ID/value. Redesigned its renderer and added the spectrometer, attributed rumor graph and noncanonical What If cabinet, with native disclosures and inline SVG. Prompt/memory exclusions run before the existing whitespace classifier.
}}

{{//[VARS RESET - DON'T MODIFY]}}
{{//[Slowburn pro maxx]}}
{{setvar::slowburnplus::}}
{{setvar::slowburnrollinit::}}
{{//Off Toggles}}
{{setvar::NoBranching::}}
{{setvar::WEBNOVEL::}}
{{setvar::ColoredDialogues::}}
{{setvar::VisualsOFF::}}
{{setvar::VillainsOFF::}}
{{setvar::TRACK::}}`,
  });
});
