import { CallLogEntryBase } from '../call-log-entry-base';

/** A recording stopped by a `stopRecording` command. */
export interface CallLogEntryRecordingStoppedPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
}

/**
 * Recording stopped (`stopRecording` SVAML command).
 *
 * Log level: `INFO`. Default message: "Recording stopped".
 */
export interface CallLogEntryRecordingStopped extends CallLogEntryBase {
  code: 'RECORDING_STOPPED';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingStoppedPayload;
}
