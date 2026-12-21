import { CallLogEntryBase } from '../call-log-entry-base';

/** A retried attempt to process or deliver a recording. */
export interface CallLogEntryRecordingProcessingRetryPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
}

/**
 * Recording processing retried.
 *
 * Log level: `INFO`. Default message: "Recording processing retry".
 */
export interface CallLogEntryRecordingProcessingRetry extends CallLogEntryBase {
  code: 'RECORDING_PROCESSING_RETRY';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingProcessingRetryPayload;
}
