import { kittySocialPlatform } from '../dsl.ts';

export const phoneSocial = kittySocialPlatform({
  value: "phone",
  label: "Phone / iMessage",
  body: `
<phone_payload_contract>
[PHONE / IMESSAGE]
[imsg]
[contact]OPTIONAL CONTACT[/contact]
[side]in|out[/side]
[time]OPTIONAL TIME[/time]
[reply_to]OPTIONAL QUOTED MESSAGE[/reply_to]
[text]MESSAGE[/text]
[attachment_url]OPTIONAL EXISTING HTTPS URL[/attachment_url]
[attachment_alt]REQUIRED WITH attachment_url[/attachment_alt]
{{if::{{.kl_swarm_social}}}}
[attachment]OPTIONAL FRESH SWARM REQUEST[/attachment]
{{/if}}
[status]OPTIONAL SENT|DELIVERED|READ[/status]
[reaction]OPTIONAL REACTION[/reaction]
[/imsg]

Optional typing indicator:
[ityping]
[contact]OPTIONAL CONTACT[/contact]
[/ityping]
Keep fields ordered; omit unused tags. Preserve who sent each message and whether it is drafted, sent, delivered, read, edited, or deleted.
{{if::{{.kl_swarm_social}}}}
For fresh attachment, omit attachment_url/attachment_alt and put one request after [/text] and before [status]/[reaction], not in a typing indicator:
[attachment]
<swarm-image
  request="generate"
  slot="phone-attachment-UNIQUE_NUMBER"
  aspect="4:3"
  character="active|none"
  persona="active|none"
  alt="Visible image attached to this phone message"
>
the actual image sent through Messages
</swarm-image>
[/attachment]
Use 3:4 for selfies/portraits, 9:16 for phone screenshots or stories, 16:9 for established wide captures.
{{/if}}
{{if::{{var::KL_SOCIAL_ACTIONS}}}}
If {{user}} can choose a reply, append:
[imreplies]
1 | First reply
2 | Second reply
3 | Optional third reply
4 | Optional fourth reply
[/imreplies]
{{/if}}
{{if::{{var::KL_SOCIAL_SHELL}}}}
Wrap the thread in:
<payload>
<!-- PHONE_MESSAGES_START -->
[phone]
[contact]OPTIONAL CONTACT[/contact]
[subtitle]OPTIONAL STATUS[/subtitle]
[device_time]OPTIONAL DEVICE TIME[/device_time]
[carrier]OPTIONAL CARRIER[/carrier]
[battery]OPTIONAL NUMERIC PERCENT[/battery]
[/phone]
...imsg blocks, optional ityping and imreplies...
<!-- PHONE_MESSAGES_END -->
</payload>
{{else}}
Put all imsg, optional ityping and imreplies blocks in one standalone phone payload.
{{/if}}
</phone_payload_contract>
`,
});
