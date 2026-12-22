import { CallLogEntryBase } from '../call-log-entry-base';

/** The response received for a webhook request. */
export interface CallLogEntryWebhookResponseReceivedPayload {
  /** The name of the webhook event that was triggered. */
  webhookName: string;
  /** The body of the webhook response. */
  body: string;
  /** The time taken to receive the response, in milliseconds. */
  responseTimeMs: number;
  /** The HTTP status code of the response. */
  responseCode: number;
}

/**
 * Webhook response received.
 *
 * Log level: `INFO`. Default message: "Webhook response received".
 */
export interface CallLogEntryWebhookResponseReceived extends CallLogEntryBase {
  code: 'WEBHOOK_RESPONSE_RECEIVED';
  logLevel: 'INFO';
  payload: CallLogEntryWebhookResponseReceivedPayload;
}
