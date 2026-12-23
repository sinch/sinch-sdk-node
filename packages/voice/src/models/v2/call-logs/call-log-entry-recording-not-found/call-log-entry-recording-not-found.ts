import { CallLogEntryBase } from '../call-log-entry-base';

/** A stop request for a recording that was not running. */
export interface CallLogEntryRecordingNotFoundPayload {
  /** The `recordingName` the stop request referred to. */
  recordingName: string;
}

/**
 * Stop requested for a recording that was never started or has already finished, for example because
 * the `recordingName` does not match a started recording, the recording was already stopped, or it
 * ended when the call was hung up. Nothing was stopped and the call flow continued.
 *
 * Log level: `WARNING`. Default message: "Recording not found".
 */
export interface CallLogEntryRecordingNotFound extends CallLogEntryBase {
  code: 'RECORDING_NOT_FOUND';
  logLevel: 'WARNING';
  payload: CallLogEntryRecordingNotFoundPayload;
}
