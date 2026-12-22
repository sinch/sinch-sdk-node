import { CallLogEntryBase } from '../call-log-entry-base';

/** A beep detected by answering machine detection. */
export interface CallLogEntryAmdBeepPayload {
  /** The time from the start of detection until the beep was detected, in milliseconds. */
  durationMs: number;
}

/**
 * Answering machine detection detected the voicemail beep.
 *
 * Log level: `INFO`. Default message: "AMD beep".
 */
export interface CallLogEntryAmdBeep extends CallLogEntryBase {
  code: 'AMD_BEEP';
  logLevel: 'INFO';
  payload: CallLogEntryAmdBeepPayload;
}
