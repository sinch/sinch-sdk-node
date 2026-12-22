/**
 * The type of endpoint an initiated call leg connects to.
 *
 * - `PHONE`: A call to the telephone network.
 * - `SIP`: A call to a SIP endpoint.
 * - `VOICE_RELAY`: A call to the voice relay service.
 * - `STREAM`: A call to a media stream (WebSocket).
 * - `SERVER`: A server-side call leg created through the API.
 */
export type CallLogCallType =
  'PHONE'
  | 'SIP'
  | 'VOICE_RELAY'
  | 'STREAM'
  | 'SERVER'
  | string;
