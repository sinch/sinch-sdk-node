/**
 * How a call terminated. Covers the final states of `callResult` only.
 *
 * - `COMPLETED`: The call was answered and ended normally.
 * - `BUSY`: The destination was busy.
 * - `REJECTED`: The call was rejected by the destination.
 * - `NOT_ANSWERED`: The destination did not answer.
 * - `CANCELLED`: The call was cancelled before it was answered.
 * - `FAILED`: The call could not be completed.
 */
export type CallLogCallEndResult =
  'COMPLETED'
  | 'BUSY'
  | 'REJECTED'
  | 'NOT_ANSWERED'
  | 'CANCELLED'
  | 'FAILED'
  | string;
