import { CallLogEntryBase } from '../call-log-entry-base';

/** The Voice Relay connection that was established and the settings it was opened with. */
export interface CallLogEntryVoiceRelayCallConnectedPayload {
  /** The WebSocket endpoint of the application backend (`voiceRelay.endpoint` in the request). */
  endpoint: string;
  /** The default text-to-speech voice used on the connection (`voiceRelay.ttsVoice` in the request). */
  ttsVoice: string;
  /** The BCP-47 language tag used for speech-to-text transcription (`voiceRelay.sttLanguage` in the request). */
  sttLanguage: string;
  /** Whether text-to-speech playback is interrupted when inbound speech is detected (`voiceRelay.enableInterruptions` in the request). */
  enableInterruptions: boolean;
}

/**
 * Call leg connected to the Voice Relay service (`VOICE_RELAY` connect type).
 *
 * Log level: `INFO`. Default message: "Voice relay call connected".
 */
export interface CallLogEntryVoiceRelayCallConnected extends CallLogEntryBase {
  code: 'VOICE_RELAY_CALL_CONNECTED';
  logLevel: 'INFO';
  payload: CallLogEntryVoiceRelayCallConnectedPayload;
}
