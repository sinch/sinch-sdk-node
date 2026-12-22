import { CallLogEntryBase } from '../call-log-entry-base';
import { CallLogIncomingCallType } from '../call-log-incoming-call-type';

/** An inbound call received by the platform. */
export interface CallLogEntryCallIncomingPayload {
  /** The type of endpoint the call originates from. */
  callType: CallLogIncomingCallType;
  /** The origin of the call, as a phone number, SIP URI or in-app identity. */
  from: string;
  /** The destination of the call, as a phone number, SIP URI or in-app identity. */
  to: string;
}

/**
 * Inbound call received.
 *
 * Log level: `INFO`. Default message: "Incoming call".
 */
export interface CallLogEntryCallIncoming extends CallLogEntryBase {
  code: 'CALL_INCOMING';
  logLevel: 'INFO';
  payload: CallLogEntryCallIncomingPayload;
}
