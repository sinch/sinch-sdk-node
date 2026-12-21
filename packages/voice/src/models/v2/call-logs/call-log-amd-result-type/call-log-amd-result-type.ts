/**
 * The outcome reported by answering machine detection.
 *
 * - `HUMAN`: A human answered the call.
 * - `MACHINE`: An answering machine answered the call.
 * - `UNKNOWN`: The detection was inconclusive.
 */
export type CallLogAmdResultType =
  'HUMAN'
  | 'MACHINE'
  | 'UNKNOWN'
  | string;
