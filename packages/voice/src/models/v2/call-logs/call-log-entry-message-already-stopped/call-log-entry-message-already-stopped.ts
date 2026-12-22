import { CallLogEntryBase } from '../call-log-entry-base';

/** A stop request for a message that had already stopped. */
export interface CallLogEntryMessageAlreadyStoppedPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
}

/**
 * Stop requested for a message that was no longer playing.
 *
 * Log level: `WARNING`. Default message: "Message already stopped".
 */
export interface CallLogEntryMessageAlreadyStopped extends CallLogEntryBase {
  code: 'MESSAGE_ALREADY_STOPPED';
  logLevel: 'WARNING';
  payload: CallLogEntryMessageAlreadyStoppedPayload;
}
