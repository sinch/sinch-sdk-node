import { CallLogEntryBase } from '../call-log-entry-base';

/** Message playback that was stopped. */
export interface CallLogEntryPlaybackStoppedPayload {
  /** The names of the messages whose playback was stopped, comma-separated. */
  messageNames: string;
  /** The options applied when stopping playback. Empty when no options were applied. */
  flags: string;
}

/**
 * Message playback stopped (`stopMessages` SVAML command).
 *
 * Log level: `INFO`. Default message: "Playback stopped".
 */
export interface CallLogEntryPlaybackStopped extends CallLogEntryBase {
  code: 'PLAYBACK_STOPPED';
  logLevel: 'INFO';
  payload: CallLogEntryPlaybackStoppedPayload;
}
