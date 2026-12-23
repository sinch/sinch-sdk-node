import { CallLogEntryBase } from '../call-log-entry-base';

/** The callout API request received by the platform. */
export interface CallLogEntryCalloutApiRequestPayload {
  /** The body of the callout API request, as received. Values of `credentials` properties are masked (`***`). */
  body: string;
}

/**
 * Callout API request received.
 *
 * Log level: `INFO`. Default message: "Callout API request".
 */
export interface CallLogEntryCalloutApiRequest extends CallLogEntryBase {
  code: 'CALLOUT_API_REQUEST';
  logLevel: 'INFO';
  payload: CallLogEntryCalloutApiRequestPayload;
}
