import { RecordingDestination } from '../recording-destination';

/**
 * Configuration for automatic speech-to-text transcription of the recording.
 */
export interface TranscriptionOptions {
  /** If true, the recording will be transcribed to text. */
  isEnabled: boolean;
  /** Language code in BCP-47 format. */
  locale?: string;
  /**
   * The storage the transcript is delivered to. When omitted, the transcript is stored next to the recording,
   * unless the recording uses an `https` destination. A pre-signed URL points to a single file, so the transcript
   * has no location to be stored in; set this destination to receive the transcript in that case.
   */
  destination?: RecordingDestination;
}
