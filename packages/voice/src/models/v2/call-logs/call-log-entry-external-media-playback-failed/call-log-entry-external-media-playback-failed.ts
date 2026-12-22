import { CallLogEntryBase } from '../call-log-entry-base';

/** An external media file that failed to play. */
export interface CallLogEntryExternalMediaPlaybackFailedPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** A description of the playback failure. */
  message: string;
}

/**
 * External media playback failed.
 *
 * Log level: `ERROR`. Default message: "External media playback failed".
 */
export interface CallLogEntryExternalMediaPlaybackFailed extends CallLogEntryBase {
  code: 'EXTERNAL_MEDIA_PLAYBACK_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryExternalMediaPlaybackFailedPayload;
}
