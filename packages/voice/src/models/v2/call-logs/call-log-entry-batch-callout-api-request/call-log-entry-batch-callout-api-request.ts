import { CallLogEntryBase } from '../call-log-entry-base';

/** A batch callout API request received by the platform. */
export interface CallLogEntryBatchCalloutApiRequestPayload {
  /** The time-to-live requested for the batch, in seconds. */
  ttlSeconds: number;
  /** The maximum call initiation rate requested for the batch, in calls per second. */
  requestedCps: number;
  /** The body of the batch callout API request. */
  body: string;
}

/**
 * Batch callout API request received.
 *
 * Log level: `INFO`. Default message: "Batch callout API request".
 */
export interface CallLogEntryBatchCalloutApiRequest extends CallLogEntryBase {
  code: 'BATCH_CALLOUT_API_REQUEST';
  logLevel: 'INFO';
  payload: CallLogEntryBatchCalloutApiRequestPayload;
}
