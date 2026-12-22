import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryTranscriptionProcessingRetryPayload = Record<string, never>;

/**
 * Transcription processing retried.
 *
 * Log level: `INFO`. Default message: "Transcription processing retry".
 */
export interface CallLogEntryTranscriptionProcessingRetry extends CallLogEntryBase {
  code: 'TRANSCRIPTION_PROCESSING_RETRY';
  logLevel: 'INFO';
  payload: CallLogEntryTranscriptionProcessingRetryPayload;
}
