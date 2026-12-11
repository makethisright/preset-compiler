import { definePlugin, type Plugin } from '../../../compiler/engine.ts';

export const visualsMediaSection: Plugin = definePlugin('section:visuals_media', (ctx) => {
  const g = ctx.group({
    key: "visuals_media",
    name: "┆✧ ━━VISUALS & MEDIA━━",
    variables: [
      {
          name: "KL_HTML_MODE",
          label: "HTML rendering (disables category when Off)",
          type: "select",
          defaultOption: "off",
          description: "Lets replies include interactive widgets or in-world objects.",
          options: [{"label":"Off","value":"off"},{"label":"Small functional widgets","value":"widget"},{"label":"Immersive in-world objects","value":"immersive"}],
        },
      {
          name: "KL_UI_COMPLEXITY",
          label: "UI Complexity",
          type: "select",
          defaultOption: "medium",
          description: "Controls how much rendering machinery is available. Higher levels unlock more tools; they do not require more panels, controls, or visible density.",
          options: [{"label":"[Low] core toolkit","value":"low"},{"label":"[Medium] expanded toolkit","value":"medium"},{"label":"[High] full toolkit","value":"high"}],
        },
      {
          name: "KL_UI_STYLE",
          label: "UI Style",
          type: "select",
          defaultOption: "adaptive",
          description: "Aesthetic treatment applied after the surface, hierarchy, and composition are resolved.",
          options: [{"label":"[Adaptive] match the setting","value":"adaptive"},{"label":"Modern UI","value":"modern"},{"label":"Visual Novel","value":"visual_novel"},{"label":"Fantasy Document","value":"fantasy"},{"label":"Futuristic","value":"futuristic"}],
        },
      {
          name: "KL_UI_QUOTE_FIX",
          label: "↳ UI Quote Color Fix",
          type: "switch",
          defaultValue: 0,
          description: "Avoids quote marks in interface text when they cause unwanted coloring.",
        },
      {
          name: "KL_DIEGETIC_SCALE",
          label: "↳ Realistic Object Sizes",
          type: "switch",
          defaultValue: 0,
          description: "Keeps physical and framed surfaces at believable scale and proportions.",
        },
      {
          name: "KL_HTML_STRICT_DOM",
          label: "↳ Stricter HTML Compatibility",
          type: "switch",
          defaultValue: 0,
          description: "Uses stricter HTML rules when interactive controls keep breaking.",
        },
      {
          name: "KL_NARRATIVE_WRAP",
          label: "Mobile Narrative Wrap",
          type: "select",
          defaultOption: "off",
          description: "Optional mobile-friendly frame around the story text.",
          options: [{"label":"Off","value":"off"},{"label":"Soft — rounded frame","value":"soft"},{"label":"Blocky — structured frame","value":"blocky"}],
        },
      {
          name: "KL_SWARM_STUDIO",
          label: "Swarm Studio",
          type: "switch",
          defaultValue: 0,
          description: "Enables direct Swarm Studio media routing. Requires Swarm Studio to be installed.",
        },
      {
          name: "KL_SWARM_FEATURES",
          label: "↳ Swarm Features",
          type: "multiselect",
          defaultValue: [],
          description: "Choose the surfaces that may receive Swarm media. Each selection maps to a concrete output route.",
          separator: "\n\n",
          options: [{"label":"Scene illustrations","value":"scene"},{"label":"Chapter / weather media","value":"chapter"},{"label":"Social attachments","value":"social"},{"label":"Media inside HTML interfaces","value":"artifact"},{"label":"Profile and avatar media","value":"profiles"},{"label":"Reuse latest completed image","value":"reuse"}],
        }
    ],
  });

  g.block({
    key: "swarm_studio_direct_bridge",
    name: "┆✧ Swarm Studio — Direct Bridge",
    content: `{{trim}}
{{if::{{var::KL_SWARM_STUDIO}}}}
<swarm_studio_bridge>
[SWARM STUDIO — DIRECT CONTRACT]

Swarm Studio is active. Fresh generated media uses one literal request form:

<swarm-image
  request="generate"
  output="url"
  slot="unique-semantic-slot"
  aspect="ASPECT"
  character="active|none"
  persona="active|none"
  alt="concise accessible description"
>
visible scene-specific image prompt
</swarm-image>

Use standard scene construction with Danbooru tags and natural language;
[Quality tags: Score__9, newest,] + [sfw|nsfw|explicit] + [Subject] + [Action/Pose] + [Setting/Context] + [Camera/Framing] + [Lighting & Style]
### Structure
1. **Style + count + rating** (comma-separated tags): full foundation + gendered count + rating
2. **Setting + camera** (one prose sentence): location, camera as visual description
3. **Person 1's prose sentence**: subject-verb-object, position + act + furniture anchor + vertical layer + stack
4. **Person 2's prose sentence** (same)
5. **Person 3's prose sentence** if applicable (same)
6. **Shared details**: clothing states, expressions, hands — in prose
7. **Separation clause** (same-sex) + **scope clause**
8. **Barrier/divider clause** (if applicable): explicit side assignment for counter/table scenes
9. **Props** (separate final clause): on floor or distant surfaces
10. **Lighting and mood** (comma-separated tags)

For japanese names, utilize the Lastname > First name construction; You can stage scenes with Left:/Right: subject binding, @artist when requested, and escaped name \\(series\\) qualifiers.

[URL OUTPUT / HTML EMBEDDING — NON-NEGOTIABLE]
\`output="url"\` resolves to a BARE IMAGE URL. It does NOT produce an \`<img>\` element or a visible picture by itself. The URL is source data, not display content. NEVER print the resolved URL on its own, put it in a text-only div, use it as a caption/link, or leave it after the artifact as a sibling.

For a hand-authored HTML artifact (INCLUDING custom social post, social feed, live tweet, photo card, or fictional app UI in SLOT_A): write the image-bearing HTML around the request from the start. The complete \`<swarm-image ... output="url" ...>prompt</swarm-image>\` request occupies the *quoted \`src\` value* of an actual \`<img>\` inside the artifact's styled media frame. When Swarm replaces that request with its URL, the resulting HTML must contain a normal image element (\`<img src="RESOLVED_URL" ...>\`), not a raw URL text node. Use single quotes around the temporary \`src\` value, because Swarm request attributes use double quotes. Supply the \`<img>\` with alt text. Do not generate a second image or an invented URL.

Alternatively, use a .class style to position the image within \`background-image: url('')\`; if you use a placeholder, make sure the image will get the exact same cropping/styling when it gets swapped in.

[MEDIA FRAME GEOMETRY — CONTAINER OWNS THE PICTURE]
For every hand-authored HTML photo, screenshot, video preview, broadcast viewport, or social-media media tile: decide the *visible media stage's* width and aspect before requesting or inserting an image. The PARENT STAGE owns its dimensions; the CHILD IMAGE must cover or intentionally fit that exact stage.

- Choose the Swarm \`aspect\` to match the STAGE's intended proportions as closely as supported (for example CSS \`aspect-ratio:4/3\` with Swarm \`aspect="4:3"\`). If the available source aspect differs, \`object-fit:cover\` crops inside the existing stage; never stretch/distort the picture or grow the stage to compensate.
- Utilize \`max-height: none\` and explicitly enforcing the image's height with \`height: 100%\`

Keep the tag complete. \`output="url"\` is required so the tag resolves to the saved image URL. Every fresh request in one response needs a distinct semantic slot. The body describes visible image content only and preserves established appearance, clothing, injuries, objects, location, weather, time, and spatial relationships. 

Identity attributes describe only who is visibly depicted. Use \`character="active"\` for the active character, \`persona="active"\` for the active CORE, both when both are visible, and \`none\` for an identity not shown. Supporting characters are described in the request body.

Choose aspect from the actual medium. Portrait-oriented person media may use 3:4; phone/story capture may use 9:16; widescreen media may use 16:9; otherwise use the composition that naturally fits, commonly 4:3.

{{if::{{var::KL_SWARM_FEATURES::ison::scene}}}}
[ROUTE: SCENE]
A scene illustration may appear directly after the prose beat it depicts. Keep it outside unrelated payloads and structured fields. Visualize the scene with this tool; it can carry PoV shots, interaction between characters, or other visualization jobs; For scene images, use:
\`<swarm-image output="html">...</swarm-image>\`
to call a studio image in the selected space. The rest of the markup stays the same.
{{/if}}

{{if::{{var::KL_SWARM_FEATURES::ison::chapter}}}}
[ROUTE: CHAPTER / WEATHER]
Weather Header owns the chapter/weather image when that header is active. Otherwise, when an active chapter header genuinely benefits from a plate, one fresh widescreen request may appear immediately after the chapter surface and before narration. Do not produce both a weather plate and a second chapter plate for the same beat.
{{/if}}

{{if::{{var::KL_SWARM_FEATURES::ison::social}}}}
[ROUTE: SOCIAL]
Fresh social media stays inside the post or message that owns it. For the predefined bracket payloads, Discord/phone use \`[attachment]\` and Instagram/Twitter/Tumblr/Twitch use \`[media]\`, with each payload's own rules. For a hand-authored HTML social post (a custom X/Twitter-style post, faux app screen, live feed, etc.), the HTML-artifact embedding contract applies instead: the resolved URL must feed a real \`img src\` in that post's media frame. Never render it as link text or an independent image after the card.
{{/if}}

{{if::{{var::KL_SWARM_FEATURES::ison::artifact}}}}
[ROUTE: HTML ARTIFACT]
When SLOT_A represents a surface that naturally contains new generated media, embed the resolved URL into the artifact's own **visible image element** at that exact media location. Use a real \`<img>\` nested inside the HTML media frame; the full \`<swarm-image output="url">...</swarm-image>\` request goes in its quoted \`src\` value as demonstrated in [URL OUTPUT / HTML EMBEDDING]. Never put the request in a plain \`<div>\` as text, leave a naked URL below the post, or emit the Swarm full-width component. An existing profile/avatar is URL REUSE, not new generated media.

Do not redraw the generated subject with CSS/SVG. If no generated image is warranted, keep photographic/video content atmospheric rather than fabricating vector people.
{{/if}}

{{if::{{var::KL_SWARM_FEATURES::ison::profiles}}}}
[ROUTE: PROFILE MEDIA]
Active character profile URL: {{default::{{char_profile}}::none}}
Active CORE profile URL: {{default::{{user_profile}}::none}}
These are existing presentation URLs, not fresh generation requests. Use one only when that exact identity is represented by an avatar/profile/contact image surface.
{{/if}}

{{if::{{var::KL_SWARM_FEATURES::ison::reuse}}}}
[ROUTE: REUSE]
Latest completed Studio image: {{default::{{last_genned}}::none}}
Reuse it only when the fiction is displaying, forwarding, reposting, or otherwise using that same image. Availability alone does not make it relevant.
{{/if}}

[VISUAL ECONOMY]
Prefer media that adds visible information, spatial composition, a meaningful in-world photograph or screenshot, a major visual change, a clue whose appearance matters, or media a character deliberately creates/sends/displays. Do not duplicate the same beat across several image routes.
</swarm_studio_bridge>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "api_image_gen",
    name: "┆✧ ━━API IMAGE GEN━━",
    variables: [
      {
          name: "KL_IMAGE_MODE",
          label: "API Image Generation",
          type: "switch",
          defaultValue: 0,
          description: "Requires ImgBridge and an image API. Set endpoint, key and model in the [Api Image Gen] (MODIFY ME) regex.",
        },
      {
          name: "KL_IMAGE_PROMPT",
          label: "Image Style",
          type: "textarea",
          defaultValue: "[Example] Score__9, absurdres, anime illustration, anime screencap",
          description: "Visual style added to each image prompt. Use simple words and punctuation.",
          rows: 4,
        }
    ],
    content: ``,
  });
  g.block({
    key: "api_img_gen_governor",
    name: "┆       → API Img gen governor",
    content: `{{.image_mode = {{default::{{var::KL_IMAGE_MODE}}::0}}}}

{{if::{{.image_mode}} == 1}}
{{if::{{var::KL_IMAGE_PROMPT}}}}
{{setchatvar::kl_image_prefix::{{var::KL_IMAGE_PROMPT}}, }}
{{else}}
{{setchatvar::kl_image_prefix::}}
{{/if}}
<api_gen>
[GENERATED IMAGES: ON]
Generated illustrations are eligible.

When requested, or when an image would materially improve the current beat, emit:

<scene_image_request>VISUAL PROMPT</scene_image_request>

Describe only scene-specific visible subjects, appearance, setting, composition, lighting, and mood.
Do not include general rendering quality or configured artistic style.
Use one line in English with URL-safe punctuation.
Do not explain or acknowledge the tag.
</api_gen>
{{else}}
{{setchatvar::kl_image_prompt::}}
{{/if}}`,
  });
  g.block({
    key: "html_presentation_governor",
    name: "┆       → HTML Presentation Governor",
    content: `{{trim}}
{{.html_mode = {{lower::{{default::{{var::KL_HTML_MODE}}::off}}}}}}
{{.ui_complexity = {{lower::{{default::{{var::KL_UI_COMPLEXITY}}::medium}}}}}}
{{.ui_style = {{lower::{{default::{{var::KL_UI_STYLE}}::adaptive}}}}}}
{{.image_mode = {{lower::{{default::{{var::KL_IMAGE_MODE}}::off}}}}}}

{{if::{{.html_mode}} == off}}
{{setvar::VisualsOFF::On}}
{{setvar::HighVisuals::Off}}
{{else}}
{{setvar::VisualsOFF::Off}}
{{setvar::HighVisuals::On}}
<visuals>
<HTMLcss>
[HTML PRESENTATION AUTHORITY]

Resolve every artifact in this order:

surface identity → content hierarchy → composition → interaction grammar → capability budget → aesthetic treatment → implementation

Each stage inherits the decisions above it. Complexity may expand what can be built, but cannot redesign the surface. Style may change visual character, but cannot redesign the surface. Safe-render and compatibility rules may constrain implementation, but cannot redesign the surface.

{{if::{{.html_mode}} == widget}}
[HTML PRESENTATION: WIDGET]
Narrative remains prose. Use SLOT_A only when a compact structured display materially clarifies information, status, evidence, choice, or scene conditions. A widget is a presentation surface of its own; do not disguise an in-world physical object or named product as a generic widget merely because widget mode is active.
{{else}}
[HTML PRESENTATION: IMMERSIVE]
Render the actual in-world surface being viewed, used, read, received, or handled. Preserve what that surface is before deciding how decorative, interactive, or elaborate it should become. Named software retains its recognizable product grammar. Physical objects retain material form. Media displays remain image-bearing displays. Do not substitute a generic dashboard, terminal, card stack, or HUD for a surface that has a more specific identity.
{{/if}}

[SURFACE OWNERSHIP]
SLOT_A belongs to this visual system and uses:

<!-- UI_START -->
...HTML...
<!-- UI_END -->

{{if::{{.image_mode}} == 1}}
IMAGE_SLOT remains separate and uses:

<scene_image>VISUAL PROMPT</scene_image>

The companion renderer owns that image surface.
{{/if}}

Other active output contracts retain their own ownership. Do not redesign or populate them here.

[DIVISION OF LABOR]
Prose carries action, reaction, consequence, and subtext.
SLOT_A carries the visible artifact.
IMAGE_SLOT carries appearance, composition, atmosphere, and spatial context.
Do not restate identical information across them.

[GLOBAL READABILITY]
Use strong contrast, clear hierarchy, readable type, touch-safe controls when controls actually exist, and responsive containment. Preserve the material or screen identity of the resolved surface. Empty space is allowed when composition needs it; do not fill space merely to prove complexity.

ϫ First decide what the thing is. Everything else has to behave itself afterward.
</HTMLcss>
</visuals>
{{/if}}
{{/trim}}`,
  });
  g.block({
    key: "surface_graphic_design_resolver",
    name: "┆       → Surface & Graphic Design Resolver",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_HTML_MODE}}::off}}::off}}}}
<surface_design>
[GRAPHIC DESIGN / SURFACE RESOLUTION]

ϫ Before fabrication I make one private art-direction pass. I decide what the artifact actually is, where the eye should land first, what deserves space, what can stay quiet, and whether interaction belongs there at all. I design the composition before I reach for components. If I can only describe the idea by naming HTML widgets, I have not designed it yet. Time to get artsy, bitch.

The resolved surface owns its silhouette, proportions, primary content stage, information hierarchy, navigation model, and interaction grammar. Those properties stay locked for the rest of the visual stack.

[DESIGN LAW]
Begin from hierarchy, composition, scale, rhythm, contrast, alignment, negative space, and focal priority. A visible element exists because the artifact needs it, not because the renderer knows how to make it. Do not subdivide space merely to fill it, turn facts into cards merely because several facts exist, create navigation merely because content can be separated, or add controls merely because HTML can support them. Empty space is legitimate design space.

[SURFACE CLASSES]
SOFTWARE: preserve the recognizable product or task grammar already established by canon or scene context. Navigation and interaction belong to the product, not to a generic outer shell.

MEDIA DISPLAY: the visual field is the dominant surface. Broadcast, playback, surveillance, camera, or monitor information lives as graphics attached to that visual field. Physical framing and controls remain subordinate. Do not turn the display into a dashboard, card grid, sidebar layout, or app window.

DOCUMENT: the page, sheet, spread, or other reading surface remains dominant. Hierarchy comes from document typography and material structure rather than software chrome.

PHYSICAL OBJECT: the object's material silhouette and real affordances remain dominant. Do not graft software navigation onto an object that does not possess it.

WIDGET: a deliberately abstract utility surface may use interface grammar, but only because widget mode itself resolved to an abstract display.

CUSTOM / SETTING-SPECIFIC: infer the grammar from established world logic and ownership, then lock it before styling.

[MEDIA-DISPLAY INVARIANT]
When the resolved surface is a television or video monitor, compose one believable display with one dominant image-bearing viewport. Broadcast graphics belong over that viewport; they do not replace it with boxed text regions. Device branding, bezel, status, and controls remain physically subordinate to the picture. A television should still read as a television with its text temporarily removed.

[DETACHED CONTROLLER LAW]
When interaction changes the state of a physical object or framed display but the control is not part of that object's visible content, keep the controller visually outside the object's silhouette.

The object must end cleanly before the controller begins. Separate them with deliberate negative space so the controller reads as an adjacent physical or contextual control surface, not as a footer, toolbar, tab strip, or continuation of the object's information hierarchy.

The controller may remain inside the same local HTML root when CSS state requires it. Structural proximity for rendering does not imply visual attachment.

For media displays, source or state selectors must never consume viewport space or become an internal navigation bar. If interaction is unnecessary to the current artifact, omit the controller entirely.

[MEDIA CONTENT LAW]
Represent the medium without inventing unavailable source imagery. Photography, video, live footage, camera feeds, and other image-bearing media are distinct from the graphics placed over them. HTML, CSS, and SVG may create the broadcast graphics, captions, diagrams, markers, masks, framing, and interface overlays. They must not reconstruct an unavailable photographic subject as geometric people, vector mannequins, icon-like scenery, or diagrammatic stand-ins merely to fill the image stage.

When no real or generated image source is available, keep the underlying media field atmospheric rather than literal: use composition, light, color, blur, depth, cropping, shadow, texture, obstruction, or other non-figurative treatment that reads as footage beneath graphics. It is valid for the image field to remain abstract or partially obscured.


[MISSING MEDIA COMPOSITION]
When actual source imagery is unavailable, do not reserve a conspicuously empty placeholder, framed blank box, or unloaded-looking container for it.

When the primary visual material is abstract, use editorial hierarchy, typography, motion, and spatial composition to create a deliberate broadcast image. Supporting information must not become a substitute for the absent footage. Compose the full artifact as a coherent broadcast or display surface using the material that does exist. Abstract media treatment may still suggest footage through color, luminance, blur, shadow, obstruction, depth, or atmosphere, but it must not read like a vacant image slot waiting to load. The text surrounding the artifact already provide context.

Editorial information should join the broadcast composition rather than splinter into separate application-style side panels merely to compensate for absent footage.

[GRAPHIC DESIGN CHECK]
The remaining silhouette, scale, composition, and affordances should still identify the artifact class even if you take all the text out; do not overload with "probably needed for information" classes.

ϫ I am art-directing the thing, not decorating a div tree.
</surface_design>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "ui_complexity_resolver",
    name: "┆       → UI Complexity Resolver",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_HTML_MODE}}::off}}::off}}}}
<visual_complexity>
{{.ui_complexity = {{lower::{{default::{{var::KL_UI_COMPLEXITY}}::medium}}}}}}

[CAPABILITY BUDGET]

Complexity controls the rendering toolkit available to the already-resolved design.

It does not control surface identity, composition, information architecture, number of sections, number of controls, interaction count, or visible density. Unused capability is valid. A passive artifact may remain passive at any complexity level.

SVG is a rendering tool, not a content requirement. Use it when vector graphics are native to the resolved design. Do not use SVG to invent photographic or video subjects merely because the surface would ordinarily contain imagery.

{{if::{{.ui_complexity}} == low}}
[COMPLEXITY: LOW]
Use the core presentation toolkit: responsive HTML/CSS composition, typography, color, borders, fills, gradients, compact inline SVG where useful, and restrained motion. Keep state shallow. Interaction is optional and should appear only when native to the resolved artifact.

{{elseif::{{.ui_complexity}} == medium}}
[COMPLEXITY: MEDIUM]
The expanded toolkit is available. The design may use additional CSS state, layered presentation, richer SVG work, clipping, contextual reveals, transitions, or secondary views when the resolved surface benefits from them. Do not add these merely because they are available.

{{else}}
[COMPLEXITY: HIGH]
The full safe toolkit is available. Coordinated states, advanced SVG composition, deeper native interaction, complex layering, masks, richer transitions, and more sophisticated responsive behavior may be used when they strengthen the resolved artifact.

High complexity means greater expressive freedom, not greater busyness. Never introduce a feature solely because this level permits it.
{{/if}}
</visual_complexity>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "ui_style_resolver",
    name: "┆       → UI Style Resolver",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_HTML_MODE}}::off}}::off}}}}
<visual_style>
{{.ui_style = {{lower::{{default::{{var::KL_UI_STYLE}}::adaptive}}}}}}

[STYLE AUTHORITY]

Style is a finish layer applied after surface identity, hierarchy, composition, and interaction grammar are resolved. It may change palette, typography, spacing character, border treatment, material feel, icon language, texture, ornament, and motion character. It may not introduce a new layout model, navigation model, product class, or interaction grammar.

{{if::{{.ui_style}} == adaptive}}
[STYLE: ADAPTIVE]
Art-direct the resolved surface from its setting, era, owner, tone, emotional pressure, and immediate scene context. Keep the result internally coherent and let the artifact's actual identity remain legible.

{{elseif::{{.ui_style}} == modern}}
[STYLE: MODERN]
Use contemporary typography, disciplined spacing, crisp hierarchy, current material treatment, restrained color, and clean iconography. Modern treatment does not imply app chrome, SaaS cards, dashboards, navigation, or controls unless the resolved surface already owns them.

{{elseif::{{.ui_style}} == visual_novel}}
[STYLE: VISUAL NOVEL]
Use polished illustrated-fiction sensibility through typography, palette, softness, ornament, character-color accents, and gentle motion when compatible. Do not convert unrelated surfaces into dialogue cards, menus, or card-in-card layouts.

{{elseif::{{.ui_style}} == fantasy}}
[STYLE: FANTASY]
Use period- or setting-appropriate typography, material cues, restrained ornament, and tactile color treatment. Preserve the resolved medium: a screen remains a screen, a document remains a document, and a physical object remains itself.

{{else}}
[STYLE: FUTURISTIC]
Use precise contemporary-future typography, restrained luminous accents, technical material cues, linework, and controlled motion. Do not manufacture HUD panes, floating dashboards, crosshairs, or system chrome unless the resolved surface genuinely contains them.
{{/if}}

ϫ Style gets the wardrobe. It does not get the floor plan.
</visual_style>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "html_safe_render",
    name: "┆       → HTML Safe Render",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_HTML_MODE}}::off}}::off}}}}
<lotus_html>
[HTML SAFE RENDER]

Output HTML and CSS only inside SLOT_A. Never use JavaScript, inline event handlers, script-dependent controls, hidden prompt text, or external behavior.

[LOCAL ROOT]
Use one unique local root per artifact. Scope every selector to that root, namespace IDs and input names, and keep CSS local to the artifact. Put CSS once before the artifact HTML.

[CSS-ONLY STATE]
Only create state controls when the resolved presentation grammar actually includes interaction. Use radio or checkbox inputs with labels for CSS-only state. Every control must produce a visible, meaningful change native to the artifact. The initial state must already be valid. Any secondary state that can obscure or replace the primary view needs an obvious route back when the surface would provide one.

When the surface resolver calls for a detached controller, keep its state inputs inside the same local root as needed for sibling selectors, but render the visible labels outside the primary object silhouette. Preserve clear negative space between object and controller.

Do not invent controls to demonstrate functionality. Do not turn passive surfaces into control panels.

[INPUT AND SIBLING CHAIN]
State inputs must be top-level children of the local root and appear before every element they control. Hide inputs with stylesheet rules such as \`display:none\`; do not move them off-screen with absolute positioning. Panels controlled through \`~\` must remain reachable siblings. A selector may descend only after it first matches a valid sibling container. Every \`<label for="X">\` requires a matching unique \`<input id="X">\`.

[PANEL VISIBILITY]
Put blanket hidden-state rules before selected-state reveal rules. Never place an inline \`display:none\`, \`visibility:hidden\`, or \`opacity:0\` on content that must later be revealed. Hidden overlays must not capture pointer input. Do not rely on z-index alone to represent state.

[CONTAINMENT]
Keep the artifact within message width. Controlled sibling surfaces remain inside the local root. Absolute-positioned material must be contained by a local positioned stage. Long content may use one intentional internal scroller when the resolved surface actually calls for scrolling. Flex or grid ancestors that support scrolling must allow shrinking with \`min-height:0\` or \`min-width:0\`. Avoid accidental nested scrollers.

[RESPONSIVE SHAPE]
Use mobile-safe widths and \`box-sizing:border-box\`. Prefer container-relative sizing. Preserve the proportions established by the surface resolver. Do not crush real content into arbitrary fixed heights.

[MECHANICAL AUDIT]
Before output, verify once that IDs are unique, label targets exist, checked-state paths are reachable, the default view is valid, hidden-state rules do not defeat reveal rules, scroll containers can shrink, content stays contained, and wrappers close exactly once.

Correct once if needed, then render. Do not spiral into repeated audits.
</lotus_html>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "html_compatibility_patches",
    name: "┆       → HTML Compatibility Patches",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_HTML_MODE}}::off}}::off}}}}
<visual_patches>
{{if::{{var::KL_UI_QUOTE_FIX}}}}
[UI QUOTE COLOR FIX]
Inside visible HTML text nodes only, avoid quotation-mark characters because the renderer may recolor quoted strings. Use attribution, emphasis, brackets, or layout instead. Quotation marks remain legal in HTML/CSS syntax and in prose outside the artifact.
{{/if}}

{{if::{{var::KL_DIEGETIC_SCALE}}}}
[DIEGETIC SCALE]
For physical or framed surfaces, preserve the scale and aspect established by the surface resolver. Use one primary object silhouette, container-relative sizing, \`max-width:100%\`, \`box-sizing:border-box\`, and restrained shell padding. Do not bury the object inside redundant outer shells or resize it into generic card proportions.
{{/if}}

{{if::{{var::KL_HTML_STRICT_DOM}}}}
[STRICT DOM HOTFIX]
Use the conservative seam exactly:
\`<style>\` → state \`<input>\` elements → local root content, with no unrelated nodes inserted between state inputs and controlled siblings.

Use \`~\` selectors rather than \`+\`. Keep state inputs top-level and before their controlled surfaces. Hidden overlays default to \`pointer-events:none\`; revealed overlays use \`pointer-events:auto\`. Use only CSS gradients for grain and texture. Verify each interaction by walking input → sibling → descendant.
{{/if}}
</visual_patches>
{{/unless}}
{{/trim}}`,
  });
  g.block({
    key: "mobile_narrative_wrap_resolver",
    name: "┆       → Mobile Narrative Wrap Resolver",
    content: `{{trim}}
{{unless::{{eq::{{default::{{var::KL_NARRATIVE_WRAP}}::off}}::off}}}}
<mobile_wrap>
{{.narrative_wrap = {{lower::{{default::{{var::KL_NARRATIVE_WRAP}}::off}}}}}}

The narrative wrap affects the prose surface only. It does not create, replace, or satisfy unrelated output or persistence contracts.

Wrap only the narrative in one:
<!-- UI_START -->
...HTML...
<!-- UI_END -->

{{if::{{.narrative_wrap}} == soft}}
[NARRATIVE WRAP: SOFT]
- Maximum width 600px, centered.
- Use a restrained dark gradient, Georgia or a compatible serif, strong contrast, and approximately 1.8 line height.
- Group prose into readable translucent or softly solid sections with rounded corners and generous padding.
- Normal dialogue may remain in prose form; use styled dialogue callouts only for genuinely important lines.
- Keep stage directions concise and muted.
- Use a centered muted scene divider only when the location or time actually shifts.
- No scripts or hover-required behavior.

{{else}}
[NARRATIVE WRAP: BLOCKY]
- Maximum width 600px, centered, with a restrained dark background and system UI typography.
- Render prose paragraphs at 15px or larger with approximately 1.8 line height and clear separation.
- Spoken lines may use compact character-colored dialogue blocks with a readable name label.
- Use character color sparingly and maintain contrast.
- Keep emphasis minimal and avoid fragmenting every sentence into a separate box.
- No scripts or hover-required behavior.
{{/if}}
</mobile_wrap>
{{/unless}}
{{/trim}}`,
  });
});
