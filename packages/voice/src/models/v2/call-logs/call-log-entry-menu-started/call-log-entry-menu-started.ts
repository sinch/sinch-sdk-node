import { CallLogEntryBase } from '../call-log-entry-base';

/** The configuration of a menu that started collecting input (mirrors the `menu` SVAML command). */
export interface CallLogEntryMenuStartedPayload {
  /** The minimum number of input characters accepted. */
  minimumInputLength: number;
  /** The maximum number of input characters accepted. */
  maximumInputLength: number;
  /** The sequence that ends input collection. Empty when none is configured. */
  terminatingSequence: string;
  /** The maximum time allowed to collect input, in seconds. */
  inputTimeoutDurationSeconds: number;
  /** The number of times the prompt is repeated when input is not matched. */
  repeatCount: number;
}

/**
 * Menu input collection started.
 *
 * Log level: `INFO`. Default message: "Menu started".
 */
export interface CallLogEntryMenuStarted extends CallLogEntryBase {
  code: 'MENU_STARTED';
  logLevel: 'INFO';
  payload: CallLogEntryMenuStartedPayload;
}
