import { Call } from '../call';

/**
 * Identifies the type of call event that triggered this webhook notification.
 *
 * Call-related webhook events always start with `call.` followed by the type of event that triggered them.
 * Events triggered by the `webhook` SVAML command are dynamic and follow the pattern `call.webhook.<webhookName>`.
 *
 * - `call.incoming`: Triggered when an inbound call arrives on a service configured with a webhook URL.
 * - `call.answered`: Triggered when an outbound call is answered by the recipient.
 * - `call.busy`: Triggered when the outbound call recipient is busy.
 * - `call.rejected`: Triggered when the outbound call is rejected by the recipient.
 * - `call.timeout`: Triggered when the outbound call was not answered within the dial timeout.
 * - `call.hangup`: Triggered when the call is disconnected.
 * - `call.failed`: Triggered when the call could not be set up.
 * - `call.amd.human`: Triggered when answering machine detection determines that a human answered the call.
 * - `call.amd.machine`: Triggered when answering machine detection determines that a machine answered the call.
 * - `call.amd.beep`: Triggered when answering machine detection detects a voicemail beep.
 * - `call.amd.no_beep`: Triggered when answering machine detection determines that a machine answered the call, but no voicemail beep is detected.
 * - `call.amd.unknown`: Triggered when answering machine detection cannot determine whether a human, machine, or beep was detected.
 * - `call.amd.failed`: Triggered when answering machine detection fails and no result can be produced.
 * - `call.message.finished`: Triggered when playback of a `messages` sequence ends, including when it is interrupted by `stopMessages`.
 * - `call.recording.finished`: Triggered when a recording is successfully stopped. This event does not guarantee that the recorded file has been delivered to the configured destination yet.
 * - `call.recording.failed`: Triggered when recording could not be started.
 * - `call.menu`: Triggered when a menu fails to collect a matching input and no `onFailure` commands are defined for that menu. Input that matches a menu match item does not trigger this event; a `webhook` command within the menu `matches` can be used to send a webhook request for a specific input.
 */
export type WebhookEvent =
  | 'call.incoming'
  | 'call.answered'
  | 'call.busy'
  | 'call.rejected'
  | 'call.timeout'
  | 'call.hangup'
  | 'call.failed'
  | 'call.amd.human'
  | 'call.amd.machine'
  | 'call.amd.beep'
  | 'call.amd.no_beep'
  | 'call.amd.unknown'
  | 'call.amd.failed'
  | 'call.message.finished'
  | 'call.recording.finished'
  | 'call.recording.failed'
  | 'call.menu'
  | string;

/**
 * Information about the menu interaction that triggered the webhook, including the menu name and the input sequence received from the user.
 *
 * This property is also included for webhooks triggered by the `webhook` command within a menu context.
 */
export interface WebhookMenu {
  /** The name of the menu that triggered this webhook event. */
  menuName: string;
  /** The input sequence gathered from the user by the menu. */
  input: string;
}

/**
 * The event payload delivered to the webhook endpoint.
 */
export interface WebhookRequest {
  /** @see WebhookEvent */
  event: WebhookEvent;
  /** The current state of the call at the time the event was triggered. */
  call: Call;
  /** @see WebhookMenu */
  menu?: WebhookMenu;
}
