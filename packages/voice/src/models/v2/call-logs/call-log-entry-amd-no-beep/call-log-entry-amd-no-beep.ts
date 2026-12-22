import { CallLogEntryBase } from '../call-log-entry-base';

/** Answering machine detection finished without detecting the voicemail beep. */
export interface CallLogEntryAmdNoBeepPayload {
  /** The time spent listening for a beep, in milliseconds. */
  durationMs: number;
}

/**
 * Answering machine detection finished without detecting a beep.
 *
 * Log level: `INFO`. Default message: "AMD no beep".
 */
export interface CallLogEntryAmdNoBeep extends CallLogEntryBase {
  code: 'AMD_NO_BEEP';
  logLevel: 'INFO';
  payload: CallLogEntryAmdNoBeepPayload;
}
