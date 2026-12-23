import { CallLogEntryBase } from '../call-log-entry-base';
import { CallReason } from '../../call';

/** A call that failed to connect. */
export interface CallLogEntryCallFailedPayload {
  /** The underlying cause of the failure. */
  reason: CallReason;
  /** A description of the failure. */
  message: string;
}

/**
 * Call failed to connect.
 *
 * Log level: `ERROR`. Default message: "Call failed".
 */
export interface CallLogEntryCallFailed extends CallLogEntryBase {
  code: 'CALL_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryCallFailedPayload;
}
