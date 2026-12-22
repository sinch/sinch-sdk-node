import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryAmdCommandExecutedPayload = Record<string, never>;

/**
 * Answering machine detection started for the call.
 *
 * Log level: `INFO`. Default message: "Command executed: AMD".
 */
export interface CallLogEntryAmdCommandExecuted extends CallLogEntryBase {
  code: 'AMD_COMMAND_EXECUTED';
  logLevel: 'INFO';
  payload: CallLogEntryAmdCommandExecutedPayload;
}
