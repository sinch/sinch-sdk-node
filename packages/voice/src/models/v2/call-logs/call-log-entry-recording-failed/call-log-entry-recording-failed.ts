import { CallLogEntryBase } from '../call-log-entry-base';

/** A recording that failed. */
export interface CallLogEntryRecordingFailedPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
}

/**
 * Recording failed.
 *
 * Log level: `ERROR`. Default message: "Recording failed".
 */
export interface CallLogEntryRecordingFailed extends CallLogEntryBase {
  code: 'RECORDING_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryRecordingFailedPayload;
}
