import { CallLogEntryBase } from '../call-log-entry-base';

/** A webhook request sent by the platform. */
export interface CallLogEntryWebhookRequestSentPayload {
  /** The name of the webhook event that was triggered. */
  webhookName: string;
  /** The destination the webhook request was sent to. */
  url: string;
  /** The body of the webhook request. */
  body: string;
}

/**
 * Webhook request sent to the customer backend.
 *
 * Log level: `INFO`. Default message: "Webhook request sent".
 */
export interface CallLogEntryWebhookRequestSent extends CallLogEntryBase {
  code: 'WEBHOOK_REQUEST_SENT';
  logLevel: 'INFO';
  payload: CallLogEntryWebhookRequestSentPayload;
}
