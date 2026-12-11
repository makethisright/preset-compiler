import { kittySocialPlatform } from '../dsl.ts';

export const tumblrSocial = kittySocialPlatform({
  value: "tumblr",
  label: "Tumblr posts / reblogs / asks",
  body: `
<tumblr_payload_contract>
[TUMBLR NATIVE V4 — ORDERED POST FAMILY]
Use only established posts, reblogs, asks, notes, or replies. This is blogging, not a message transcript. Preserve each blog's distinct voice and source/visibility.
Required V4 tags for every post: [author], [text], [notes_count]. [text] may be empty for ask-only/media-only; unknown count is literally \`unknown\`, never fabricated.

One post; exact order (optional fields omitted when unused):
[tbpost]
[author]ORIGINAL BLOG[/author]
[time]OPTIONAL TIME[/time]
[title]OPTIONAL TITLE[/title]
[chain]OPTIONAL COMPLETE tbreblog ADDITIONS, OLDEST FIRST[/chain]
[text]ORIGINAL BODY, EMPTY IF ASK/MEDIA ONLY[/text]
[media_url]OPTIONAL EXACT HTTPS URL OR none[/media_url]
[media_alt]OPTIONAL VISIBLE DESCRIPTION[/media_alt]
{{if::{{.kl_swarm_social}}}}
[media]OPTIONAL FRESH SWARM IMAGE REQUEST[/media]
{{/if}}
[tags]OPTIONAL ACTUAL TAGS[/tags]
[notes_count]ESTABLISHED COUNT OR unknown[/notes_count]
[notes]OPTIONAL COMPLETE tbnote BLOCKS[/notes]
[reblogger]OPTIONAL REBLOGGING BLOG[/reblogger]
[reblogged_from]OPTIONAL DIRECT SOURCE BLOG[/reblogged_from]
[ask_from]OPTIONAL BLOG OR Anonymous[/ask_from]
[ask_text]OPTIONAL ACTUAL QUESTION[/ask_text]
[answer_by]OPTIONAL ANSWERING BLOG[/answer_by]
[answer_text]OPTIONAL ANSWER[/answer_text]
[avatar_url]OPTIONAL EXISTING HTTPS URL OF ORIGINAL AUTHOR[/avatar_url]
[reblogger_avatar_url]OPTIONAL EXISTING HTTPS URL OF REBLOGGER[/reblogger_avatar_url]
[/tbpost]

Reblog-chain addition inside [chain], earliest addition first:
[tbreblog]
[author]BLOG THAT ADDED THESE WORDS[/author]
[text]ONLY THIS BLOG'S ADDITION[/text]
[/tbreblog]
Expandable note inside [notes]:
[tbnote]
[author]BLOG THAT LEFT NOTE[/author]
[kind]OPTIONAL replied / reblogged / liked[/kind]
[time]OPTIONAL TIME[/time]
[text]VISIBLE NOTE TEXT; EMPTY FOR LIKE[/text]
[replies]OPTIONAL COMPLETE tbreply BLOCKS[/replies]
[/tbnote]
Note reply inside [replies]:
[tbreply]
[author]BLOG THAT REPLIED[/author]
[time]OPTIONAL TIME[/time]
[text]ACTUAL REPLY[/text]
[/tbreply]

Chronology: [author]/[text] always belong to the ORIGINAL post (or ask answerer), never the newest reblog. Put later written contributions only in [chain], oldest to newest; renderer does not sort. [reblogger] is top attribution, not a chain entry; [reblogged_from] is immediate source, if known. Omit both without a reblog. Ask question uses [ask_from]/[ask_text]; answer uses [answer_by]/[answer_text], never duplicated in [text]. Don't invent notes/likes/followers/blogs or counts. Avatars require known real image URLs, not generated media or guessed paths.
{{if::{{.kl_swarm_social}}}}
For fresh media inside tbpost, set [media_url]none[/media_url], accurate [media_alt], and one [media] before [tags]:
[media]
<swarm-image
  request="generate"
  slot="tumblr-post-UNIQUE_NUMBER"
  aspect="3:4"
  character="active|none"
  persona="active|none"
  alt="Actual visible image published by this blog"
>
the visible media this blog genuinely published
</swarm-image>
[/media]
Use 4:3 for photos, 16:9 for wide screencaps, 9:16 for tall phone screencaps. No generated avatar substitutes; no media after [/tbpost].
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If the CORE can act on a Tumblr post, append 2–4 unsent options (only accessible actions):
[tbactions]
1 | First response or action
2 | Second response or action
3 | Optional third
4 | Optional fourth
[/tbactions]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
Use ONE wrapper appropriate to the established device:
Phone dashboard:
<!-- TUMBLR_PHONE_START -->
...complete tbpost blocks, then optional tbactions...
<!-- TUMBLR_PHONE_END -->
Desktop/browser dashboard INSTEAD:
<!-- TUMBLR_DESKTOP_START -->
...complete tbpost blocks, then optional tbactions...
<!-- TUMBLR_DESKTOP_END -->
If device unknown, use standalone output; do not invent a device, navigation, or sidebar content.
{{else}}
Output standalone complete tbpost/tbnote/tbreblog/tbreply as applicable, then optional tbactions, without dashboard wrapper.
{{/if}}
Never output raw Tumblr HTML. Preserve the author's original informal formatting, not uniform narrator prose.
</tumblr_payload_contract>
`,
});
