import { CallLogEntryBase } from '../call-log-entry-base';
import { CallLogAmdResultType } from '../call-log-amd-result-type';

/** The outcome of answering machine detection for the call. */
export interface CallLogEntryAmdResultPayload {
  /** The detection outcome. */
  result: CallLogAmdResultType;
  /** The time taken to reach the detection outcome, in milliseconds. */
  durationMs: number;
}

/**
 * Answering machine detection reached a result.
 *
 * Log level: `INFO`. Default message: "AMD result".
 */
export interface CallLogEntryAmdResult extends CallLogEntryBase {
  code: 'AMD_RESULT';
  logLevel: 'INFO';
  payload: CallLogEntryAmdResultPayload;
}
