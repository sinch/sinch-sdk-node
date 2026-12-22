import { CallLogLevel } from '../call-log-level';
import { CallLogCode } from '../call-log-code';

/** Envelope fields common to every call log entry. */
export interface CallLogEntryBase {
  /** The ID of the call. */
  callId: string;
  /** The ID of the service the call belongs to. Omitted when not recorded for the call. */
  serviceId?: string;
  /** The ID of the session the call belongs to. Omitted when not recorded for the call. */
  sessionId?: string;
  /** When the event occurred (UTC, RFC 3339), as stamped by the producing service. */
  eventTime: Date;
  /** The severity of a log entry. */
  logLevel: CallLogLevel;
  /** Identifies the event a log entry records. New values may be added; clients must tolerate unknown codes. */
  code: CallLogCode;
  /** A short human-readable message describing the entry. Fixed per `code`; do not parse. */
  message: string;
  /** Details specific to the entry; the schema is determined by `code`. Codes with no details return `{}`. */
  payload: object;
}
