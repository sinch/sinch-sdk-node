import { CallLogEntryBase } from '../call-log-entry-base';
import { RecordingFormatType } from '../../recording-format-type';
import { RecordingType } from '../../recording-type';

/** The configuration of a recording that started. */
export interface CallLogEntryRecordingStartedPayload {
  /** The name identifying the recording within the call (`recordingName` in the SVAML). */
  recordingName: string;
  /** The audio format of the recording. */
  format: RecordingFormatType;
  /** The voice streams included in the recording. */
  recordingType: RecordingType;
  /** The destination the recording is delivered to. */
  destinationUrl: string;
  /** Indicates whether transcription was requested for the recording. */
  transcriptionEnabled: boolean;
  /** The BCP-47 language code used for transcription. Empty when transcription is not enabled. */
  transcriptionLocale: string;
}

/**
 * Recording started.
 *
 * Log level: `INFO`. Default message: "Recording started".
 */
export interface CallLogEntryRecordingStarted extends CallLogEntryBase {
  code: 'RECORDING_STARTED';
  logLevel: 'INFO';
  payload: CallLogEntryRecordingStartedPayload;
}
