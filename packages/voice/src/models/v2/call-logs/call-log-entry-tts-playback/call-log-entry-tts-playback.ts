import { CallLogEntryBase } from '../call-log-entry-base';

/** A text-to-speech message whose playback started. */
export interface CallLogEntryTtsPlaybackPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** The text synthesized into speech. */
  text: string;
  /** The name of the voice used for synthesis. */
  voiceName: string;
}

/**
 * Text-to-speech playback started.
 *
 * Log level: `INFO`. Default message: "TTS playback started".
 */
export interface CallLogEntryTtsPlayback extends CallLogEntryBase {
  code: 'TTS_PLAYBACK';
  logLevel: 'INFO';
  payload: CallLogEntryTtsPlaybackPayload;
}
