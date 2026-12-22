import { CallLogEntryBase } from '../call-log-entry-base';

/** A name in the SVAML that collides with one already in use in the call. */
export interface CallLogEntryDuplicateCallNamePayload {
  /** The duplicated name. */
  value: string;
}

/**
 * A call leg reused a `callName` already in use; the `onFailure` commands were executed.
 *
 * Log level: `WARNING`. Default message: "Duplicate callName, executing onFailure commands".
 */
export interface CallLogEntryDuplicateCallName extends CallLogEntryBase {
  code: 'DUPLICATE_CALL_NAME';
  logLevel: 'WARNING';
  payload: CallLogEntryDuplicateCallNamePayload;
}
