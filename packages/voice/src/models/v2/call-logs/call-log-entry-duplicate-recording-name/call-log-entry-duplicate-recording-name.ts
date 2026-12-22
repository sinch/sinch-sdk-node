import { CallLogEntryBase } from '../call-log-entry-base';

/** A name in the SVAML that collides with one already in use in the call. */
export interface CallLogEntryDuplicateRecordingNamePayload {
  /** The duplicated name. */
  value: string;
}

/**
 * A recording reused a `recordingName` already in use; the `onFailure` commands were executed.
 *
 * Log level: `WARNING`. Default message: "Duplicate recordingName, executing onFailure commands".
 */
export interface CallLogEntryDuplicateRecordingName extends CallLogEntryBase {
  code: 'DUPLICATE_RECORDING_NAME';
  logLevel: 'WARNING';
  payload: CallLogEntryDuplicateRecordingNamePayload;
}
