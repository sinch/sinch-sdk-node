import { CallLogEntryBase } from '../call-log-entry-base';

/** A transcription that could not be delivered to its destination. */
export interface CallLogEntryTranscriptionDeliveryFailedPayload {
  /** A description of the delivery failure. */
  message: string;
}

/**
 * Transcription delivery failed.
 *
 * Log level: `ERROR`. Default message: "Transcription delivery failed".
 */
export interface CallLogEntryTranscriptionDeliveryFailed extends CallLogEntryBase {
  code: 'TRANSCRIPTION_DELIVERY_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryTranscriptionDeliveryFailedPayload;
}
