import { CallLogEntryBase } from '../call-log-entry-base';

/** An external media file whose playback started. */
export interface CallLogEntryExternalMediaPlaybackPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** The location of the media file. */
  url: string;
}

/**
 * External media playback started.
 *
 * Log level: `INFO`. Default message: "External media playback started".
 */
export interface CallLogEntryExternalMediaPlayback extends CallLogEntryBase {
  code: 'EXTERNAL_MEDIA_PLAYBACK';
  logLevel: 'INFO';
  payload: CallLogEntryExternalMediaPlaybackPayload;
}
