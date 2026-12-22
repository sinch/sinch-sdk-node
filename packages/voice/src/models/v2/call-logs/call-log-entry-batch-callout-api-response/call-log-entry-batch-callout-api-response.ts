import { CallLogEntryBase } from '../call-log-entry-base';

/** The response returned for a batch callout API request. */
export interface CallLogEntryBatchCalloutApiResponsePayload {
  /** The body of the batch callout API response. */
  body: string;
  /** The time taken to produce the response, in milliseconds. */
  responseTimeMs: number;
  /** The HTTP status code of the response. */
  responseCode: number;
}

/**
 * Batch callout API response sent.
 *
 * Log level: `INFO`. Default message: "Batch callout API response".
 */
export interface CallLogEntryBatchCalloutApiResponse extends CallLogEntryBase {
  code: 'BATCH_CALLOUT_API_RESPONSE';
  logLevel: 'INFO';
  payload: CallLogEntryBatchCalloutApiResponsePayload;
}
