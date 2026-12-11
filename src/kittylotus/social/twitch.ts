import { kittySocialPlatform } from '../dsl.ts';

export const twitchSocial = kittySocialPlatform({
  value: "twitch",
  label: "Twitch streams / chat",
  body: `
<twitch_payload_contract>
[TWITCH — EXACT V2 REGEX CONTRACT]
Only established streams, VOD-like views, or chat encounters. Live status, participants, title, and category must be supported by fiction, never padded with arbitrary chat or fake viewer totals.

Complete player:
[twitch]
[channel]STREAM CHANNEL[/channel]
[title]STREAM TITLE[/title]
[category]GAME OR CATEGORY[/category]
[viewers]KNOWN VIEWERS OR unknown[/viewers]
[time]OPTIONAL ELAPSED TIME[/time]
[media_url]OPTIONAL EXISTING HTTPS URL OR none[/media_url]
[media_alt]OPTIONAL VISIBLE FRAME DESCRIPTION[/media_alt]
{{if::{{.kl_swarm_social}}}}
[media]OPTIONAL FRESH SWARM REQUEST[/media]
{{/if}}
[chat]
...complete twitchchat blocks, optional twitchreplies...
[/chat]
[/twitch]

One chat message (also valid standalone without player):
[twitchchat]
[time]OPTIONAL CHAT TIMESTAMP[/time]
[author]CHAT USERNAME[/author]
[color]OPTIONAL #RRGGBB[/color]
[text]CHAT MESSAGE[/text]
[/twitchchat]
Only known/credibly observed participants. Media is an actual static frame/image, NOT a playable stream. If no URL, omit both media fields or use none with a descriptive alt for a justified placeholder.
{{if::{{.kl_swarm_social}}}}
Fresh static stream-frame image: use [media_url]none[/media_url], accurate [media_alt], and one [media] inside [twitch] before [chat]:
[media]
<swarm-image
  request="generate"
  slot="twitch-stream-UNIQUE_NUMBER"
  aspect="16:9"
  character="active|none"
  persona="active|none"
  alt="Actual visible frame from this Twitch stream"
>
what is actually visible in the stream frame
</swarm-image>
[/media]
Distinct streams require distinct slots; no image after [/twitch].
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If {{user}} can send a chat message, offer 2–4 unsent choices INSIDE [chat]:
[twitchreplies]
1 | First chat message
2 | Second chat message
3 | Optional third
4 | Optional fourth
[/twitchreplies]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
Desktop viewing scene:
<!-- TWITCH_START -->
...complete twitch block...
<!-- TWITCH_END -->
Phone viewing scene INSTEAD:
<!-- TWITCH_PHONE_START -->
...complete twitch block...
<!-- TWITCH_PHONE_END -->
Use only the known device; never both wrappers for one view.
{{else}}
Output standalone [twitch] or [twitchchat] packets without wrapper.
{{/if}}
</twitch_payload_contract>
`,
});
