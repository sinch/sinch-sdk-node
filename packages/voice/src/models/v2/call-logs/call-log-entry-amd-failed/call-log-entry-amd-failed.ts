import { CallLogEntryBase } from '../call-log-entry-base';

/** Answering machine detection that failed. */
export interface CallLogEntryAmdFailedPayload {
  /** The time answering machine detection ran before it failed, in milliseconds. `0` when it could not be started. */
  durationMs: number;
}

/**
 * Answering machine detection could not be started, or its session ended without a result.
 *
 * Log level: `ERROR`. Default message: "AMD failed".
 */
export interface CallLogEntryAmdFailed extends CallLogEntryBase {
  code: 'AMD_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryAmdFailedPayload;
}
