/**
 * Identifies the event a log entry records. New values may be added; clients must tolerate unknown codes.
 *
 * - `CALLOUT_API_REQUEST`: Callout API request received.
 * - `CALLOUT_API_RESPONSE`: Callout API response sent.
 * - `AMD_COMMAND_EXECUTED`: Answering machine detection started for the call.
 * - `AMD_RESULT`: Answering machine detection reached a result.
 * - `AMD_BEEP`: Answering machine detection detected the voicemail beep.
 * - `CALL_INCOMING`: Inbound call received.
 * - `CALL_INITIATED`: Outbound call leg initiated.
 * - `DIALING`: Call leg is being dialed.
 * - `CALL_ANSWERED`: Outbound call leg answered.
 * - `CALL_ENDED`: Call disconnected.
 * - `CALL_FAILED`: Call failed to connect.
 * - `CALL_FLOW_PAUSED`: Call flow paused (`pause` SVAML command).
 * - `RECORDING_STARTED`: Recording started.
 * - `RECORDING_FINISHED`: Recording finished.
 * - `RECORDING_FAILED`: Recording failed.
 * - `RECORDING_STOPPED`: Recording stopped (`stopRecording` SVAML command).
 * - `RECORDING_NOT_FOUND`: Stop requested for a recording that was never started or has already finished; nothing was stopped.
 * - `RECORDING_DELIVERED`: Recording delivered to its destination.
 * - `RECORDING_DELIVERY_FAILED`: Recording delivery failed.
 * - `RECORDING_PROCESSING_RETRY`: Recording processing retried.
 * - `TRANSCRIPTION_DELIVERED`: Transcription delivered to its destination.
 * - `TRANSCRIPTION_DELIVERY_FAILED`: Transcription delivery failed.
 * - `TRANSCRIPTION_PROCESSING_RETRY`: Transcription processing retried.
 * - `RECORDING_DELIVERY_NOTIFICATION`: Recording delivery notification sent.
 * - `TTS_PLAYBACK`: Text-to-speech playback started.
 * - `TTS_PLAYBACK_FAILED`: Text-to-speech playback failed.
 * - `EXTERNAL_MEDIA_PLAYBACK`: External media playback started.
 * - `EXTERNAL_MEDIA_PLAYBACK_FAILED`: External media playback failed.
 * - `EXTERNAL_MEDIA_DOWNLOADED`: External media file downloaded.
 * - `EXTERNAL_MEDIA_CACHE_HIT`: External media served from cache.
 * - `PLAYBACK_STOPPED`: Message playback stopped (`stopMessages` SVAML command).
 * - `WEBHOOK_REQUEST_SENT`: Webhook request sent to the customer backend.
 * - `WEBHOOK_RESPONSE_RECEIVED`: Webhook response received.
 * - `WEBHOOK_PROCESSING_FAILED`: Webhook delivery or response processing failed.
 * - `HANGUP_REQUESTED`: Hangup requested (`hangup` SVAML command).
 * - `INCOMING_CALL_ANSWERED`: Inbound call answered by the platform.
 * - `CALL_ADDED_TO_BRIDGE`: Call added to a bridge.
 * - `BATCH_CALLOUT_API_REQUEST`: Batch callout API request received.
 * - `BATCH_CALLOUT_API_RESPONSE`: Batch callout API response sent.
 * - `BATCH_CALLOUT_SESSION_INITIATED`: Session initiated from a batch.
 * - `PATCH_API_REQUEST`: Patch (update call) API request received.
 * - `MENU_STARTED`: Menu input collection started.
 * - `DTMF_RECEIVED`: DTMF input received.
 * - `MENU_INPUT_MATCHED`: Menu input matched a configured option.
 * - `MENU_INPUT_FAILED`: Menu input did not match any configured option.
 * - `MENU_TIMEOUT`: Menu input collection timed out.
 * - `DUPLICATE_MESSAGES_NAME`: A command reused a `messagesName` already in use; the command was dropped.
 * - `DUPLICATE_RECORDING_NAME`: A recording reused a `recordingName` already in use; the `onFailure` commands were executed.
 * - `DUPLICATE_CALL_NAME`: A call leg reused a `callName` already in use; the `onFailure` commands were executed.
 * - `MESSAGE_ALREADY_STOPPED`: Stop requested for a message that was no longer playing.
 * - `AMD_NO_BEEP`: Answering machine detection finished without detecting a beep.
 * - `AMD_FAILED`: Answering machine detection could not be started or ended without a result.
 * - `VOICE_RELAY_CALL_CONNECTED`: Call leg connected to the Voice Relay service.
 * - `VOICE_RELAY_CALL_DISCONNECTED`: Call leg disconnected from the Voice Relay service.
 * - `VOICE_RELAY_CALL_FAILED`: Voice Relay connection failed.
 * - `VOICE_RELAY_TTS_VOICE_NOT_FOUND`: Voice Relay hung up the call because the requested text-to-speech voice was not found.
 * - `STREAM_CALL_CONNECTED`: Call leg connected to a WebSocket stream endpoint.
 * - `STREAM_CALL_DISCONNECTED`: Call leg disconnected from a WebSocket stream endpoint.
 * - `STREAM_CALL_FAILED`: WebSocket stream connection failed.
 */
export type CallLogCode =
  'CALLOUT_API_REQUEST'
  | 'CALLOUT_API_RESPONSE'
  | 'AMD_COMMAND_EXECUTED'
  | 'AMD_RESULT'
  | 'AMD_BEEP'
  | 'CALL_INCOMING'
  | 'CALL_INITIATED'
  | 'DIALING'
  | 'CALL_ANSWERED'
  | 'CALL_ENDED'
  | 'CALL_FAILED'
  | 'CALL_FLOW_PAUSED'
  | 'RECORDING_STARTED'
  | 'RECORDING_FINISHED'
  | 'RECORDING_FAILED'
  | 'RECORDING_STOPPED'
  | 'RECORDING_NOT_FOUND'
  | 'RECORDING_DELIVERED'
  | 'RECORDING_DELIVERY_FAILED'
  | 'RECORDING_PROCESSING_RETRY'
  | 'TRANSCRIPTION_DELIVERED'
  | 'TRANSCRIPTION_DELIVERY_FAILED'
  | 'TRANSCRIPTION_PROCESSING_RETRY'
  | 'RECORDING_DELIVERY_NOTIFICATION'
  | 'TTS_PLAYBACK'
  | 'TTS_PLAYBACK_FAILED'
  | 'EXTERNAL_MEDIA_PLAYBACK'
  | 'EXTERNAL_MEDIA_PLAYBACK_FAILED'
  | 'EXTERNAL_MEDIA_DOWNLOADED'
  | 'EXTERNAL_MEDIA_CACHE_HIT'
  | 'PLAYBACK_STOPPED'
  | 'WEBHOOK_REQUEST_SENT'
  | 'WEBHOOK_RESPONSE_RECEIVED'
  | 'WEBHOOK_PROCESSING_FAILED'
  | 'HANGUP_REQUESTED'
  | 'INCOMING_CALL_ANSWERED'
  | 'CALL_ADDED_TO_BRIDGE'
  | 'BATCH_CALLOUT_API_REQUEST'
  | 'BATCH_CALLOUT_API_RESPONSE'
  | 'BATCH_CALLOUT_SESSION_INITIATED'
  | 'PATCH_API_REQUEST'
  | 'MENU_STARTED'
  | 'DTMF_RECEIVED'
  | 'MENU_INPUT_MATCHED'
  | 'MENU_INPUT_FAILED'
  | 'MENU_TIMEOUT'
  | 'DUPLICATE_MESSAGES_NAME'
  | 'DUPLICATE_RECORDING_NAME'
  | 'DUPLICATE_CALL_NAME'
  | 'MESSAGE_ALREADY_STOPPED'
  | 'AMD_NO_BEEP'
  | 'AMD_FAILED'
  | 'VOICE_RELAY_CALL_CONNECTED'
  | 'VOICE_RELAY_CALL_DISCONNECTED'
  | 'VOICE_RELAY_CALL_FAILED'
  | 'VOICE_RELAY_TTS_VOICE_NOT_FOUND'
  | 'STREAM_CALL_CONNECTED'
  | 'STREAM_CALL_DISCONNECTED'
  | 'STREAM_CALL_FAILED'
  | string;
