import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryCallAnsweredPayload = Record<string, never>;

/**
 * Outbound call leg answered.
 *
 * Log level: `INFO`. Default message: "Call answered".
 */
export interface CallLogEntryCallAnswered extends CallLogEntryBase {
  code: 'CALL_ANSWERED';
  logLevel: 'INFO';
  payload: CallLogEntryCallAnsweredPayload;
}
