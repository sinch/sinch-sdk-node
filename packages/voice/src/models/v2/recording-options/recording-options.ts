import { RecordingDestination } from '../recording-destination';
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
 * - With `destination`, the credentials are set inside the selected storage, for example
 *   `recordingOptions.destination.aws.credentials`. The deprecated top-level `recordingOptions.credentials` string
 *   must not be set.
 * - With the deprecated `destinationUrl`, the credentials are set in the deprecated top-level
 *   `recordingOptions.credentials` string.
 */
export interface RecordingOptions {
  /** @see RecordingFormatType */
  format?: RecordingFormatType;
  /** @see RecordingType */
  recordingType?: RecordingType;
  /**
   * The storage the recording is delivered to. Set exactly one of `aws`, `gcp`, `azure` or `https`: its name selects
   * the storage service, and the credentials are set inside it.
   *
   * Passing a {@link RecordingDestinationType} string (`AWS`, `GCP` or `AZURE`) is deprecated: the API no longer
   * accepts it. Pass a {@link RecordingDestination} object instead.
   */
  // TODO v2.0 - Remove the deprecated RecordingDestinationType string
  destination?: RecordingDestination | RecordingDestinationType;
  /**
   * Destination URL for the recording. Cannot be combined with `destination`.
   * @deprecated Use `destination` instead. Will be removed in 2.0.
   */
  destinationUrl?: string;
  /**
   * Credentials to third party storage. Can only be set together with `destinationUrl`, and must not be set together
   * with `destination`: with `destination`, set the credentials of the selected storage instead, for example
   * `recordingOptions.destination.aws.credentials`.
   * The format depends on the scheme of `destinationUrl`: `accessKeyId:secretAccessKey:region` for `s3`,
   * `accessKey:secret` for `gs`, and the storage account key for `azure`.
   * @deprecated Use the `credentials` of the selected `destination` storage instead. Will be removed in 2.0.
   */
  credentials?: string;
  /** @see TranscriptionOptions */
  transcriptionOptions?: TranscriptionOptions;
}
