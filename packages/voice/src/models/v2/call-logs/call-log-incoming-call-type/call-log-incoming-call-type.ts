/**
 * The type of endpoint an inbound call originates from.
 *
 * - `PHONE`: A call from the telephone network.
 * - `SIP`: A call from a SIP endpoint.
 */
export type CallLogIncomingCallType =
  'PHONE'
  | 'SIP'
  | string;
