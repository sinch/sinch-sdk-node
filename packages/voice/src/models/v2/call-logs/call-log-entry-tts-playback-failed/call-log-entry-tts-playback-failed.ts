import { CallLogEntryBase } from '../call-log-entry-base';

/** A text-to-speech message that failed to play. */
export interface CallLogEntryTtsPlaybackFailedPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** A description of the playback failure. */
  message: string;
}

/**
 * Text-to-speech playback failed.
 *
 * Log level: `ERROR`. Default message: "TTS playback failed".
 */
export interface CallLogEntryTtsPlaybackFailed extends CallLogEntryBase {
  code: 'TTS_PLAYBACK_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryTtsPlaybackFailedPayload;
}
