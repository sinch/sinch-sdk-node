import { CallLogEntryBase } from '../call-log-entry-base';

/** A webhook that could not be delivered or whose response could not be processed. */
export interface CallLogEntryWebhookProcessingFailedPayload {
  /** The name of the webhook event that was triggered. */
  webhookName: string;
  /** A description of the processing failure. */
  message: string;
}

/**
 * Webhook delivery or response processing failed.
 *
 * Log level: `ERROR`. Default message: "Webhook processing failed".
 */
export interface CallLogEntryWebhookProcessingFailed extends CallLogEntryBase {
  code: 'WEBHOOK_PROCESSING_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryWebhookProcessingFailedPayload;
}
