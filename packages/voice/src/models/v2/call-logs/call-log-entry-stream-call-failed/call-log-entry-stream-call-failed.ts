import { CallLogEntryBase } from '../call-log-entry-base';

/** The stream connection that failed and the reason. */
export interface CallLogEntryStreamCallFailedPayload {
  /** The WebSocket endpoint receiving the audio stream (`stream.endpoint` in the request). */
  endpoint: string;
  /** A description of the failure. */
  message: string;
}

/**
 * The call leg could not be connected to, or lost its connection with, the WebSocket stream endpoint.
 *
 * Log level: `ERROR`. Default message: "Stream call failed".
 */
export interface CallLogEntryStreamCallFailed extends CallLogEntryBase {
  code: 'STREAM_CALL_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryStreamCallFailedPayload;
}
