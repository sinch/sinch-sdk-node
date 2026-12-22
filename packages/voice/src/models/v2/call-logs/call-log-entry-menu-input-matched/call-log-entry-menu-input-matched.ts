import { CallLogEntryBase } from '../call-log-entry-base';

/** Input that matched a configured menu option. */
export interface CallLogEntryMenuInputMatchedPayload {
  /** The sequence of DTMF characters received. */
  inputSequence: string;
}

/**
 * Menu input matched a configured option.
 *
 * Log level: `INFO`. Default message: "Menu input matched".
 */
export interface CallLogEntryMenuInputMatched extends CallLogEntryBase {
  code: 'MENU_INPUT_MATCHED';
  logLevel: 'INFO';
  payload: CallLogEntryMenuInputMatchedPayload;
}
