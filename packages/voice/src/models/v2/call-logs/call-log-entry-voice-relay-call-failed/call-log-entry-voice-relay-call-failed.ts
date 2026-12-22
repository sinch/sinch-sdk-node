import { CallLogEntryBase } from '../call-log-entry-base';

/** The Voice Relay connection that failed and the reason. */
export interface CallLogEntryVoiceRelayCallFailedPayload {
  /** The WebSocket endpoint of the application backend (`voiceRelay.endpoint` in the request). */
  endpoint: string;
  /** A description of the failure. */
  message: string;
}

/**
 * The call leg could not be connected to, or lost its connection with, the Voice Relay service.
 *
 * Log level: `ERROR`. Default message: "Voice relay call failed".
 */
export interface CallLogEntryVoiceRelayCallFailed extends CallLogEntryBase {
  code: 'VOICE_RELAY_CALL_FAILED';
  logLevel: 'ERROR';
  payload: CallLogEntryVoiceRelayCallFailedPayload;
}
