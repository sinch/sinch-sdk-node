/**
 * A custom SIP header received with an inbound SIP call.
 */
export interface ReceivedCallHeadersInner {
  /** Name of the header, as received. */
  key: string;
  /** Value of the header, as received. Empty string when the original request had no value for the header. */
  value: string;
}
