import { CallLogEntryBase } from '../call-log-entry-base';

/** The stream connection that was closed, with its connection statistics. */
export interface CallLogEntryStreamCallDisconnectedPayload {
  /** The WebSocket endpoint receiving the audio stream (`stream.endpoint` in the request). */
  endpoint: string;
  /** Connection statistics collected over the lifetime of the connection, as semicolon-separated `key=value` pairs. The set of keys is informational and may change without notice. */
  stats: string;
}

/**
 * Call leg disconnected from a WebSocket stream endpoint.
 *
 * Log level: `INFO`. Default message: "Stream call disconnected".
 */
export interface CallLogEntryStreamCallDisconnected extends CallLogEntryBase {
  code: 'STREAM_CALL_DISCONNECTED';
  logLevel: 'INFO';
  payload: CallLogEntryStreamCallDisconnectedPayload;
}
