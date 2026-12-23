import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryTranscriptionDeliveredPayload = Record<string, never>;

/**
 * Transcription delivered to its destination.
 *
 * Log level: `INFO`. Default message: "Transcription delivered".
 */
export interface CallLogEntryTranscriptionDelivered extends CallLogEntryBase {
  code: 'TRANSCRIPTION_DELIVERED';
  logLevel: 'INFO';
  payload: CallLogEntryTranscriptionDeliveredPayload;
}
