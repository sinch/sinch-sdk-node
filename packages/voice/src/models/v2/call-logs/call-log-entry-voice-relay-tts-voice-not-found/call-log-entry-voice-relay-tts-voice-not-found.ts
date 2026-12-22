import { CallLogEntryBase } from '../call-log-entry-base';

/** The Voice Relay connection and the text-to-speech voice that could not be found. */
export interface CallLogEntryVoiceRelayTtsVoiceNotFoundPayload {
  /** The WebSocket endpoint of the application backend (`voiceRelay.endpoint` in the request). */
  endpoint: string;
  /** The requested text-to-speech voice name that was not found. */
  ttsVoice: string;
}

/**
 * The Voice Relay service hung up the call because the requested text-to-speech voice does not exist.
 *
 * Log level: `ERROR`. Default message: "Voice relay hung up, TTS voice not found".
 */
export interface CallLogEntryVoiceRelayTtsVoiceNotFound extends CallLogEntryBase {
  code: 'VOICE_RELAY_TTS_VOICE_NOT_FOUND';
  logLevel: 'ERROR';
  payload: CallLogEntryVoiceRelayTtsVoiceNotFoundPayload;
}
