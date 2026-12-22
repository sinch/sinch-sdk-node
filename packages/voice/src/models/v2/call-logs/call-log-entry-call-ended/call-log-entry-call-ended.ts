import { CallLogEntryBase } from '../call-log-entry-base';
import { CallReason } from '../../call';
import { CallLogCallEndResult } from '../call-log-call-end-result';

/** The outcome recorded when a call ended. */
export interface CallLogEntryCallEndedPayload {
  /** How the call terminated. */
  result: CallLogCallEndResult;
  /** The underlying cause of the outcome. */
  reason: CallReason;
}

/**
 * Call disconnected.
 *
 * Log level: `INFO`. Default message: "Call ended".
 */
export interface CallLogEntryCallEnded extends CallLogEntryBase {
  code: 'CALL_ENDED';
  logLevel: 'INFO';
  payload: CallLogEntryCallEndedPayload;
}
