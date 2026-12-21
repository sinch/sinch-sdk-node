import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryIncomingCallAnsweredPayload = Record<string, never>;

/**
 * Inbound call answered by the platform.
 *
 * Log level: `INFO`. Default message: "Incoming call answered".
 */
export interface CallLogEntryIncomingCallAnswered extends CallLogEntryBase {
  code: 'INCOMING_CALL_ANSWERED';
  logLevel: 'INFO';
  payload: CallLogEntryIncomingCallAnsweredPayload;
}
