import { CallLogEntryBase } from '../call-log-entry-base';

/** The Voice Relay connection that was closed, with its connection statistics. */
export interface CallLogEntryVoiceRelayCallDisconnectedPayload {
  /** The WebSocket endpoint of the application backend (`voiceRelay.endpoint` in the request). */
  endpoint: string;
  /** Connection statistics collected over the lifetime of the connection, as semicolon-separated `key=value` pairs. The set of keys is informational and may change without notice. */
  stats: string;
}

/**
 * Call leg disconnected from the Voice Relay service.
 *
 * Log level: `INFO`. Default message: "Voice relay call disconnected".
 */
export interface CallLogEntryVoiceRelayCallDisconnected extends CallLogEntryBase {
  code: 'VOICE_RELAY_CALL_DISCONNECTED';
  logLevel: 'INFO';
  payload: CallLogEntryVoiceRelayCallDisconnectedPayload;
}
