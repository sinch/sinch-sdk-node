import { CallLogEntryBase } from '../call-log-entry-base';

/** An external media file downloaded by the platform (cache miss). */
export interface CallLogEntryExternalMediaDownloadedPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** The location the media file was downloaded from. */
  url: string;
}

/**
 * External media file downloaded.
 *
 * Log level: `INFO`. Default message: "External media downloaded".
 */
export interface CallLogEntryExternalMediaDownloaded extends CallLogEntryBase {
  code: 'EXTERNAL_MEDIA_DOWNLOADED';
  logLevel: 'INFO';
  payload: CallLogEntryExternalMediaDownloadedPayload;
}
