import { CallLogEntryBase } from '../call-log-entry-base';

/** The response returned for a callout API request. */
export interface CallLogEntryCalloutApiResponsePayload {
  /** The body of the callout API response. Values of `credentials` properties are masked (`***`). */
  body: string;
  /** The HTTP status code of the response. */
  responseCode: number;
  /** The time taken to produce the response, in milliseconds. */
  responseTimeMs: number;
}

/**
 * Callout API response sent.
 *
 * Log level: `INFO`. Default message: "Callout API response".
 */
export interface CallLogEntryCalloutApiResponse extends CallLogEntryBase {
  code: 'CALLOUT_API_RESPONSE';
  logLevel: 'INFO';
  payload: CallLogEntryCalloutApiResponsePayload;
}
