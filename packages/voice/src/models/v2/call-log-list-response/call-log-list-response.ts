import { CallLogEntry } from '../call-logs';

/**
 * The log entries of a call.
 */
export interface CallLogListResponse {
  /** Call log entries, oldest first. Each entry matches the schema selected by its `code`. */
  logs: CallLogEntry[];
}
