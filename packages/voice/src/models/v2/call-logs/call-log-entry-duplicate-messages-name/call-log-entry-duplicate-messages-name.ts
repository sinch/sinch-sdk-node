import { CallLogEntryBase } from '../call-log-entry-base';

/** A name in the SVAML that collides with one already in use in the call. */
export interface CallLogEntryDuplicateMessagesNamePayload {
  /** The duplicated name. */
  value: string;
}

/**
 * A command reused a `messagesName` already in use; the command was dropped.
 *
 * Log level: `WARNING`. Default message: "Duplicate messagesName, command dropped".
 */
export interface CallLogEntryDuplicateMessagesName extends CallLogEntryBase {
  code: 'DUPLICATE_MESSAGES_NAME';
  logLevel: 'WARNING';
  payload: CallLogEntryDuplicateMessagesNamePayload;
}
