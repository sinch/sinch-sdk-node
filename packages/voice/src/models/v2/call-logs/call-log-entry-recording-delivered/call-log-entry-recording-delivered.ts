import { CallLogEntryBase } from '../call-log-entry-base';

/** A recording delivered to its destination. */
export interface CallLogEntryRecordingDeliveredPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
}

/**
 * Recording delivered to its destination.
 *
 * Log level: `INFO`. Default message: "Recording delivered".
 */
export interface CallLogEntryRecordingDelivered extends CallLogEntryBase {
  code: 'RECORDING_DELIVERED';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingDeliveredPayload;
}
