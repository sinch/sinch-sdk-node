import { CallLogEntryBase } from '../call-log-entry-base';

/** A call session initiated from a batch. */
export interface CallLogEntryBatchCalloutSessionInitiatedPayload {
  /** The call payload produced for this session after batch parameters were applied. */
  compiledBody: string;
}

/**
 * Session initiated from a batch.
 *
 * Log level: `INFO`. Default message: "Batch callout session initiated".
 */
export interface CallLogEntryBatchCalloutSessionInitiated extends CallLogEntryBase {
  code: 'BATCH_CALLOUT_SESSION_INITIATED';
  logLevel: 'INFO';
  payload: CallLogEntryBatchCalloutSessionInitiatedPayload;
}
