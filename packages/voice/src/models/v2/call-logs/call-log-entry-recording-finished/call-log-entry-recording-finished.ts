import { CallLogEntryBase } from '../call-log-entry-base';

/** A recording that finished. */
export interface CallLogEntryRecordingFinishedPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
}

/**
 * Recording finished.
 *
 * Log level: `INFO`. Default message: "Recording finished".
 */
export interface CallLogEntryRecordingFinished extends CallLogEntryBase {
  code: 'RECORDING_FINISHED';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingFinishedPayload;
}
