import { RecordingDestinationType } from '../recording-destination-type';
import { RecordingFormatType } from '../recording-format-type';
import { RecordingType } from '../recording-type';
import { TranscriptionOptions } from '../transcription-options';

/**
 * Recording options for this recording.
 *
 * Exactly one of `destination` and the deprecated `destinationUrl` must be set. A request that sets both is rejected.
 *
 * There are two kinds of credentials, and each goes with one of these properties:
 * - With `destination`, the credentials are set inside the selected storage, for example `recordingOptions.destination.aws.credentials`. The deprecated top-level `recordingOptions.credentials` string must not be set.
 * - With the deprecated `destinationUrl`, the credentials are set in the deprecated top-level `recordingOptions.credentials` string.
 */
export interface RecordingOptions {
  /** @see RecordingFormatType */
  format?: RecordingFormatType;
  /** @see RecordingType */
  recordingType?: RecordingType;
  /** @see RecordingDestinationType */
  destination: RecordingDestinationType;
  /** Destination URL for the recording. */
  destinationUrl: string;
  /**
   * **Deprecated:** use the `credentials` of the selected `destination` storage instead, for example `recordingOptions.destination.aws.credentials`. This top-level `recordingOptions.credentials` string can only be set together with `destinationUrl`, and must not be set together with `destination`.
   *
   * Credentials to third party storage.
   */
  credentials: string;
  /** @see TranscriptionOptions */
  transcriptionOptions?: TranscriptionOptions;
}
