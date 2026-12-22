import { CallLogEntryBase } from '../call-log-entry-base';

/** An external media file served from the platform cache without downloading. */
export interface CallLogEntryExternalMediaCacheHitPayload {
  /** The name identifying the message within the call (`messageName` in the SVAML). */
  messageName: string;
  /** The location of the cached media file. */
  url: string;
}

/**
 * External media served from cache.
 *
 * Log level: `INFO`. Default message: "External media cache hit".
 */
export interface CallLogEntryExternalMediaCacheHit extends CallLogEntryBase {
  code: 'EXTERNAL_MEDIA_CACHE_HIT';
  logLevel: 'INFO';
  payload: CallLogEntryExternalMediaCacheHitPayload;
}
