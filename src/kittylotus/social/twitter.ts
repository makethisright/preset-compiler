import { kittySocialPlatform } from '../dsl.ts';

export const twitterSocial = kittySocialPlatform({
  value: "twitter",
  label: "Twitter (classic) / tweets",
  body: `
<twitter_payload_contract>
[TWITTER CLASSIC — EXACT V2 REGEX CONTRACT]
One post (omit optional fields entirely, preserving order):
[twpost]
[author]DISPLAY NAME[/author]
[handle]OPTIONAL @HANDLE[/handle]
[time]OPTIONAL TIMESTAMP[/time]
[retweeted_by]OPTIONAL NAME RETWEETED[/retweeted_by]
[text]TWEET BODY[/text]
[media_url]OPTIONAL EXISTING HTTPS URL OR none[/media_url]
[media_alt]OPTIONAL VISIBLE DESCRIPTION[/media_alt]
{{if::{{.kl_swarm_social}}}}
[media]OPTIONAL FRESH SWARM REQUEST[/media]
{{/if}}
[metrics]OPTIONAL SUPPORTED VIEWS OR TIMESTAMP[/metrics]
[reply_count]OPTIONAL SUPPORTED REPLY COUNT[/reply_count]
[retweet_count]OPTIONAL SUPPORTED REPOST COUNT[/retweet_count]
[like_count]OPTIONAL SUPPORTED LIKE COUNT[/like_count]
[replies]OPTIONAL COMPLETE twreply BLOCKS[/replies]
[reposts]OPTIONAL COMPLETE twrepost BLOCKS[/reposts]
[/twpost]
Reply:
[twreply]
[author]DISPLAY NAME[/author]
[handle]OPTIONAL @HANDLE[/handle]
[time]OPTIONAL TIMESTAMP[/time]
[text]REPLY TEXT[/text]
[/twreply]
Repost/quote:
[twrepost]
[author]DISPLAY NAME[/author]
[handle]OPTIONAL @HANDLE[/handle]
[time]OPTIONAL TIMESTAMP[/time]
[text]REPOST OR QUOTE TEXT[/text]
[context]OPTIONAL ATTRIBUTED ORIGINAL POST[/context]
[conversation]OPTIONAL COMPLETE twreply BLOCKS[/conversation]
[/twrepost]
Nested replies/reposts/conversation contain completed child packets only. Only use [retweeted_by] for a real retweet. Do not invent metrics, accounts, viral reactions, or offscreen screenshots to fill the screen.
{{if::{{.kl_swarm_social}}}}
For fresh image, set [media_url]none[/media_url] + accurate [media_alt], and put one owned [media] in the post:
[media]
<swarm-image
  request="generate"
  slot="twitter-post-UNIQUE_NUMBER"
  aspect="4:3"
  character="active|none"
  persona="active|none"
  alt="Visible media attached to this tweet"
>
the actual image this poster published
</swarm-image>
[/media]
Use 3:4 for portraits or 16:9 for wide captures. An existing URL+alt pair uses no fresh [media].
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If {{user}} can respond, append 2–4 unsent possibilities:
[twactions]
1 | First response
2 | Second response
3 | Optional third
4 | Optional fourth
[/twactions]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
For full desktop timeline:
<!-- TW_START -->
...complete twpost blocks, then optional twactions...
<!-- TW_END -->
{{else}}
Output standalone twpost/twreply/twrepost and optional twactions; no TW_START/TW_END.
{{/if}}
</twitter_payload_contract>
`,
});
