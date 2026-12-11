import { kittySocialPlatform } from '../dsl.ts';

export const discordSocial = kittySocialPlatform({
  value: "discord",
  label: "Discord channel",
  body: `
<discord_payload_contract>
[DISCORD]
One message, keeping this field order (optional tags omitted when unused):
[dcmsg]
[author]NAME[/author]
[color]OPTIONAL #RRGGBB[/color]
[time]OPTIONAL TIMESTAMP[/time]
[reply_to]OPTIONAL QUOTED CONTEXT[/reply_to]
[text]MESSAGE[/text]
[attachment_url]OPTIONAL EXISTING HTTPS URL[/attachment_url]
[attachment_alt]REQUIRED WITH attachment_url[/attachment_alt]
{{if::{{.kl_swarm_social}}}}
[attachment]OPTIONAL FRESH SWARM REQUEST[/attachment]
{{/if}}
[reaction]OPTIONAL REACTION[/reaction]
[/dcmsg]

Keep messages separate and chronological; text should sound typed. Existing attachment_url and attachment_alt are a required pair, after [/text] and before [reaction], never Markdown/HTML or inside [attachment].
{{if::{{.kl_swarm_social}}}}
For fresh media, omit both existing attachment fields and put one request after [/text] and before [reaction]:
[attachment]
<swarm-image
  request="generate"
  slot="discord-attachment-UNIQUE_NUMBER"
  aspect="4:3"
  character="active|none"
  persona="active|none"
  alt="Visible Discord attachment"
>
the actual image attached to this Discord message
</swarm-image>
[/attachment]
Use 3:4 for selfies/portraits, 16:9 for wide/desktop captures, 9:16 for tall phone captures. Normally at most one fresh attachment per message.
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If {{user}} can choose a reply, add 2–4 unsent suggestions:
[dcreplies]
1 | First reply
2 | Second reply
3 | Optional third reply
4 | Optional fourth reply
[/dcreplies]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
Wrap complete channel traffic in:
<payload>
<!-- DC_START -->
[dcchannel]
[name]CHANNEL NAME[/name]
[topic]OPTIONAL TOPIC[/topic]
[status]OPTIONAL STATUS[/status]
[/dcchannel]
[dcmembers]
ONE ESTABLISHED MEMBER PER LINE, OMIT BLOCK IF UNKNOWN
[/dcmembers]
...dcmsg blocks, then optional dcreplies...
<!-- DC_END -->
</payload>
{{else}}
Output all dcmsg and optional dcreplies blocks inside one Discord payload; omit dcchannel/dcmembers and DC_START/DC_END.
{{/if}}
Membership is scene evidence, never UI autofill. If known, each roster entry is \`Name — known status · known activity\` with unknown details omitted. If unknown, omit dcmembers entirely. Show only the established active channel; optional [server] is a known server name, never an invented one. Renderer handles cards and media.
</discord_payload_contract>
`,
});
