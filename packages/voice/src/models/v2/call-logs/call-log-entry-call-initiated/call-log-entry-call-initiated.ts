import { CallLogEntryBase } from '../call-log-entry-base';
import { CallLogCallType } from '../call-log-call-type';

/** A call leg initiated by the platform. */
export interface CallLogEntryCallInitiatedPayload {
  /** The type of endpoint the call leg connects to. */
  callType: CallLogCallType;
  /** The origin of the call, as a phone number, SIP URI or identity. */
  from: string;
  /** The destination of the call, as a phone number, SIP URI or identity. */
  to: string;
  /** The name of the call leg (`callName` in the SVAML). When the producing service only knew an internal routing identifier it is resolved from the call's own name at read time, so clients always see the customer-facing name. */
  callName: string;
}

/**
 * Outbound call leg initiated.
 *
 * Log level: `INFO`. Default message: "Call initiated".
 */
export interface CallLogEntryCallInitiated extends CallLogEntryBase {
  code: 'CALL_INITIATED';
  logLevel: 'INFO';
  payload: CallLogEntryCallInitiatedPayload;
}
