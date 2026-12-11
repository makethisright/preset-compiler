import type { PresetMetadata } from '../../compiler/engine.ts';

export const KITTYLOTUS_METADATA: PresetMetadata = {
  "advancedSettings": {
    "collapseMessages": false,
    "customStopStrings": [],
    "seed": -1,
    "trimIncompleteWords": false
  },
  "cacheRevision": 0,
  "completionSettings": {
    "assistantImpersonation": "",
    "assistantPrefill": "",
    "continuePostfix": " ",
    "continuePrefill": false,
    "enableFunctionCalling": true,
    "enableWebSearch": false,
    "includeUsage": false,
    "namesBehavior": 0,
    "reasoningPrefill": "",
    "sendInlineMedia": true,
    "squashSystemMessages": false,
    "useSystemPrompt": true
  },
  "coverUrl": "/api/v1/images/a40462a1-4c9f-4425-ac57-95d28e765897",
  "createdAt": 1794894254,
  "customBody": {
    "enabled": false,
    "rawJson": "{ \"chat_template_kwargs\": { \"thinking\": true, \"enable_thinking\": true, \"clear_thinking\": true, \"do_sample\": true } }"
  },
  "description": "A modular RP / narrative engine focused on story-writing and world-building, focused on the world, consequences, and relations. Heavy customization, HTML directives, and systems spanning from Slow Burn to Villain Overexposure.",
  "isDefault": false,
  "lastProfileKey": null,
  "lumihubMeta": {
    "_lumiverse_install_source": "local",
    "_lumiverse_illarin_asset_id": "9998b495-1a9a-4e57-822f-3853f0b32380",
    "_lumiverse_illarin_version_number": 5,
    "_lumiverse_preset_slug": null,
    "_lumiverse_preset_creator": null,
    "_lumiverse_sealed_preset": null
  },
  "modelProfiles": {},
  "name": "≽^•⩊•^≼ [KittyLotus] ",
  "passthroughMetadata": {
    "compatibility": {},
    "updatedAt": "2026-11-07T15:41:14.079Z"
  },
  "promptBehavior": {
    "continueNudge": "{{if::{{var::speak_for_user}}}}[Continue from the last changed beat with User Persona agency open. Render both {{char}} and {{user}} in sequence without recap.]{{elseif::{{isNarrator}}}}[Continue from external steering through {{char}} and the world; preserve established cost and continuity.]{{else}}[Continue as {{char}} and the immediate world. Keep initiative, but stop before rendering {{user}}'s voluntary response.]{{/if}}\n{{if::{{var::KL_DARK_LEVEL}} >= 4}}[Maintain severe, causally earned pressure; no arbitrary reversal or retroactive failure.]{{elseif::{{var::KL_DARK_LEVEL}} >= 2}}[Carry one established cost, threat, or unresolved obligation forward.]{{else}}[Allow de-escalation or recovery when the record supports it.]{{/if}}",
    "emptySendNudge": "{{if::{{var::speak_for_user}}}}[Render the next scene beat with User Persona agency open.]{{elseif::{{isNarrator}}}}[Resolve the externally framed scene through {{char}} and the world.]{{else}}[Render only {{char}}'s next response and immediate world reaction.]{{/if}}",
    "groupNudge": "{{if::{{eq::{{groupCardMode}}::solo}}}}[Continue through {{char}}.]{{elseif::{{eq::{{groupCardMode}}::swap}}}}[Continue through focused member {{charGroupFocused}}; other members retain their own knowledge.]{{else}}[Continue the active group scene. Track each member's knowledge, position, motive, and last action separately.]{{/if}}",
    "impersonationPrompt": "{{if::{{var::speak_for_user}}}}[Render the requested User Persona continuation in the established voice, then continue the immediate beat through {{char}} only where needed. Preserve knowledge, limits, and current state.]{{elseif::{{isNarrator}}}}[Resolve the external steering into the next User Persona contribution without inventing private canon; do not explain the conversion.]{{else}}[This is an explicit one-shot request to render {{user}}. Render only the next reply from {{user}}'s established point of view and voice. Do not render {{char}}'s reply, actions, or thoughts in the same output.]{{/if}}",
    "newChatPrompt": "[Start a new chat. Initialize only enabled persisted state and inventory seeds; do not import facts from another chat.]",
    "newGroupChatPrompt": "[Start a new group chat with {{group}}. Initialize each member's knowledge and position separately; initialize only enabled persisted state.]",
    "sendIfEmpty": ""
  },
  "samplerOverrides": {
    "contextSize": null,
    "enabled": true,
    "frequencyPenalty": null,
    "maxTokens": 32905,
    "minP": null,
    "presencePenalty": null,
    "repetitionPenalty": null,
    "streaming": true,
    "temperature": null,
    "topK": null,
    "topP": null
  },
  "source": {
    "slug": null,
    "type": "local_optimized_copy",
    "importedAt": 1784857446837,
    "importedName": null,
    "importedVersion": null
  },
  "updatedAt": 1794894254
};
