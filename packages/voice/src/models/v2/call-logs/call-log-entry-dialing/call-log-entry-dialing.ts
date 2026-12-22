import { CallLogEntryBase } from '../call-log-entry-base';

/** The time limits applied while a call leg is dialed (mirrors the `dial` SVAML command). */
export interface CallLogEntryDialingPayload {
  /** The maximum time to wait for the call to be answered, in seconds. */
  dialTimeoutDurationSeconds: number;
  /** The maximum duration allowed for the call once answered, in seconds. */
  maxCallDurationSeconds: number;
}

/**
 * Call leg is being dialed.
 *
 * Log level: `INFO`. Default message: "Dialing".
 */
export interface CallLogEntryDialing extends CallLogEntryBase {
  code: 'DIALING';
  logLevel: 'INFO';
  payload: CallLogEntryDialingPayload;
}
