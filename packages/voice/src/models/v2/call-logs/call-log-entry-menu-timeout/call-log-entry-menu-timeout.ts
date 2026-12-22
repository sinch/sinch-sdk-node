import { CallLogEntryBase } from '../call-log-entry-base';

/** No details: always an empty object (`{}`). */
export type CallLogEntryMenuTimeoutPayload = Record<string, never>;

/**
 * Menu input collection timed out.
 *
 * Log level: `INFO`. Default message: "Menu timeout".
 */
export interface CallLogEntryMenuTimeout extends CallLogEntryBase {
  code: 'MENU_TIMEOUT';
  logLevel: 'INFO';
  payload: CallLogEntryMenuTimeoutPayload;
}
