/**
 * The audio codec negotiated for a stream call (`stream.streamOptions.codec` in the request).
 *
 * - `PCM`: Uncompressed raw audio.
 */
export type CallLogStreamCodec =
  'PCM'
  | string;
