import { CallLogEntryBase } from '../call-log-entry-base';

/** A requested hangup. */
export interface CallLogEntryHangupRequestedPayload {
  /** The name of the call leg (`callName` in the SVAML). When the producing service only knew an internal routing identifier it is resolved from the call's own name at read time, so clients always see the customer-facing name. */
  callName: string;
}

/**
 * Hangup requested (`hangup` SVAML command).
 *
 * Log level: `INFO`. Default message: "Hangup requested".
 */
export interface CallLogEntryHangupRequested extends CallLogEntryBase {
  code: 'HANGUP_REQUESTED';
  logLevel: 'INFO';
  payload: CallLogEntryHangupRequestedPayload;
}
