import { CallLogEntryBase } from '../call-log-entry-base';

/** Input that did not match any configured menu option. */
export interface CallLogEntryMenuInputFailedPayload {
  /** The sequence of DTMF characters received. */
  inputSequence: string;
}

/**
 * Menu input did not match any configured option.
 *
 * Log level: `INFO`. Default message: "Menu input failed".
 */
export interface CallLogEntryMenuInputFailed extends CallLogEntryBase {
  code: 'MENU_INPUT_FAILED';
  logLevel: 'INFO';
  payload: CallLogEntryMenuInputFailedPayload;
}
