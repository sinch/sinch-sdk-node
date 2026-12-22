import { CallLogEntryBase } from '../call-log-entry-base';

/** A notification about a recording delivery. */
export interface CallLogEntryRecordingDeliveryNotificationPayload {
  /** The content of the notification. */
  message: string;
}

/**
 * Recording delivery notification sent.
 *
 * Log level: `INFO`. Default message: "Recording delivery notification".
 */
export interface CallLogEntryRecordingDeliveryNotification extends CallLogEntryBase {
  code: 'RECORDING_DELIVERY_NOTIFICATION';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingDeliveryNotificationPayload;
}
