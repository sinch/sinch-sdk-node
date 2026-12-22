import { CallLogEntryBase } from '../call-log-entry-base';
import { CallLogStreamCodec } from '../call-log-stream-codec';

/** The stream connection that was established and the audio settings negotiated for it. */
export interface CallLogEntryStreamCallConnectedPayload {
  /** The WebSocket endpoint receiving the audio stream (`stream.endpoint` in the request). */
  endpoint: string;
  /** The stream protocol version in use (`stream.streamOptions.version` in the request). */
  version: number;
  /** The audio codec negotiated for a stream call (`stream.streamOptions.codec` in the request). */
  codec: CallLogStreamCodec;
  /** The audio sampling rate of the stream, in Hz (`stream.streamOptions.sampleRate` in the request). */
  sampleRate: number;
}

/**
 * Call leg connected to a WebSocket stream endpoint (`STREAM` connect type).
 *
 * Log level: `INFO`. Default message: "Stream call connected".
 */
export interface CallLogEntryStreamCallConnected extends CallLogEntryBase {
  code: 'STREAM_CALL_CONNECTED';
  logLevel: 'INFO';
  payload: CallLogEntryStreamCallConnectedPayload;
}
