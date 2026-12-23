import { CallLogEntryBase } from '../call-log-entry-base';

/** A recording that could not be delivered to its destination. */
export interface CallLogEntryRecordingDeliveryFailedPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
  /** A description of the delivery failure. */
  message: string;
}

/**
 * Recording delivery failed.
 *
 * Log level: `ERROR`. Default message: "Recording delivery failed".
 */
export interface CallLogEntryRecordingDeliveryFailed extends CallLogEntryBase {
  code: 'RECORDING_DELIVERY_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryRecordingDeliveryFailedPayload;
}
