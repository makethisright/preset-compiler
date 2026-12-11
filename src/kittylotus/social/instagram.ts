import { kittySocialPlatform } from '../dsl.ts';

export const instagramSocial = kittySocialPlatform({
  value: "instagram",
  label: "Instagram",
  body: `
<instagram_payload_contract>
[INSTAGRAM]
Feed post:
[igpost]
[author]DISPLAY NAME[/author]
[handle]@handle[/handle]
[avatar_color]OPTIONAL #RRGGBB[/avatar_color]
[time]OPTIONAL TIMESTAMP[/time]
[location]OPTIONAL LOCATION[/location]
[media_url]EXACT EXISTING HTTPS URL OR none[/media_url]
[media_alt]CONCISE VISIBLE DESCRIPTION[/media_alt]
{{if::{{.kl_swarm_social}}}}
[media]OPTIONAL FRESH SWARM REQUEST[/media]
{{/if}}
[caption]CAPTION[/caption]
[likes]OPTIONAL LIKE COUNT OR LABEL[/likes]
[comments]OPTIONAL VISIBLE COMMENTS[/comments]
[/igpost]
Story:
[igstory]
[author]DISPLAY NAME[/author]
[handle]@handle[/handle]
[time]OPTIONAL AGE[/time]
[media_url]EXACT EXISTING HTTPS URL OR none[/media_url]
[media_alt]CONCISE VISIBLE DESCRIPTION[/media_alt]
{{if::{{.kl_swarm_social}}}}
[media]OPTIONAL FRESH SWARM REQUEST[/media]
{{/if}}
[caption]OPTIONAL STORY TEXT[/caption]
[/igstory]

Use [media_url]none[/media_url] if no existing URL or if generating fresh media. Preserve what each audience actually saw: captions, comments, story framing, filters, cropping, edits, and deletion.
{{if::{{.kl_swarm_reuse}}}}
Completed Studio URL eligible ONLY if this exact image was genuinely posted/reposted/forwarded/shown (not merely because it is available):
{{default::{{last_genned}}::none}}
Never use resolved \`none\` as an actual URL.
{{/if}}
{{if::{{.kl_swarm_social}}}}
For a fresh post, include accurate [media_alt], [media_url]none[/media_url], and one owned [media] after [/media_alt] before [caption]:
[media]
<swarm-image
  request="generate"
  slot="instagram-post-UNIQUE_NUMBER"
  aspect="3:4"
  character="active|none"
  persona="active|none"
  alt="Visible media in this Instagram feed post"
>
the actual image published in this feed post
</swarm-image>
[/media]
For a fresh story, also use [media_url]none[/media_url] + accurate [media_alt], then place its separate request in the owning story before [caption]:
[media]
<swarm-image
  request="generate"
  slot="instagram-story-UNIQUE_NUMBER"
  aspect="9:16"
  character="active|none"
  persona="active|none"
  alt="Visible media in this Instagram story"
>
the actual vertical media published in this story
</swarm-image>
[/media]
Feed supports 3:4 portrait or 4:3 landscape. Never put [media] after [/igpost] or [/igstory].
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If {{user}} can comment, append:
[igcomments]
1 | First comment
2 | Second comment
3 | Optional third comment
4 | Optional fourth comment
[/igcomments]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
Wrap the feed in:
<payload>
<!-- IG_START -->
[igfeed]
[title]Instagram[/title]
[profile]OPTIONAL DISPLAY NAME[/profile]
[handle]OPTIONAL @handle[/handle]
[bio]OPTIONAL BIO[/bio]
[stats]OPTIONAL POST/FOLLOWER/FOLLOWING SUMMARY[/stats]
[/igfeed]
...igpost/igstory blocks, then optional igcomments...
<!-- IG_END -->
</payload>
{{else}}
Output standalone posts/stories and optional igcomments inside one Instagram payload.
{{/if}}
</instagram_payload_contract>
`,
});
