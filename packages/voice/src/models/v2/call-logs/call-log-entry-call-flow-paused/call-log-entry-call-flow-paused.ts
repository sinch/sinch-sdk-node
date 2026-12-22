import { CallLogEntryBase } from '../call-log-entry-base';

/** A pause applied to the call flow. */
export interface CallLogEntryCallFlowPausedPayload {
  /** The duration of the pause, in milliseconds. */
  durationMs: number;
}

/**
 * Call flow paused (`pause` SVAML command).
 *
 * Log level: `INFO`. Default message: "Call flow paused".
 */
export interface CallLogEntryCallFlowPaused extends CallLogEntryBase {
  code: 'CALL_FLOW_PAUSED';
  logLevel: 'INFO';
  payload: CallLogEntryCallFlowPausedPayload;
}
