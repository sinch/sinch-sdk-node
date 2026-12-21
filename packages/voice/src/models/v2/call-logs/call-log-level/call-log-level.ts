/**
 * The severity of a log entry.
 *
 * - `INFO`: A normal step of the call flow.
 * - `WARNING`: The SVAML or request was handled, but not as written (e.g. a command was dropped).
 * - `ERROR`: An operation failed.
 */
export type CallLogLevel =
  'INFO'
  | 'WARNING'
  | 'ERROR'
  | string;
