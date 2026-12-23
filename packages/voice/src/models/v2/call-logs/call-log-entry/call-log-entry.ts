import { CallLogEntryCalloutApiRequest } from '../call-log-entry-callout-api-request';
import { CallLogEntryCalloutApiResponse } from '../call-log-entry-callout-api-response';
import { CallLogEntryAmdCommandExecuted } from '../call-log-entry-amd-command-executed';
import { CallLogEntryAmdResult } from '../call-log-entry-amd-result';
import { CallLogEntryAmdBeep } from '../call-log-entry-amd-beep';
import { CallLogEntryCallIncoming } from '../call-log-entry-call-incoming';
import { CallLogEntryCallInitiated } from '../call-log-entry-call-initiated';
import { CallLogEntryDialing } from '../call-log-entry-dialing';
import { CallLogEntryCallAnswered } from '../call-log-entry-call-answered';
import { CallLogEntryCallEnded } from '../call-log-entry-call-ended';
import { CallLogEntryCallFailed } from '../call-log-entry-call-failed';
import { CallLogEntryCallFlowPaused } from '../call-log-entry-call-flow-paused';
import { CallLogEntryRecordingStarted } from '../call-log-entry-recording-started';
import { CallLogEntryRecordingFinished } from '../call-log-entry-recording-finished';
import { CallLogEntryRecordingFailed } from '../call-log-entry-recording-failed';
import { CallLogEntryRecordingStopped } from '../call-log-entry-recording-stopped';
import { CallLogEntryRecordingNotFound } from '../call-log-entry-recording-not-found';
import { CallLogEntryRecordingDelivered } from '../call-log-entry-recording-delivered';
import { CallLogEntryRecordingDeliveryFailed } from '../call-log-entry-recording-delivery-failed';
import { CallLogEntryRecordingProcessingRetry } from '../call-log-entry-recording-processing-retry';
import { CallLogEntryTranscriptionDelivered } from '../call-log-entry-transcription-delivered';
import { CallLogEntryTranscriptionDeliveryFailed } from '../call-log-entry-transcription-delivery-failed';
import { CallLogEntryTranscriptionProcessingRetry } from '../call-log-entry-transcription-processing-retry';
import { CallLogEntryRecordingDeliveryNotification } from '../call-log-entry-recording-delivery-notification';
import { CallLogEntryTtsPlayback } from '../call-log-entry-tts-playback';
import { CallLogEntryTtsPlaybackFailed } from '../call-log-entry-tts-playback-failed';
import { CallLogEntryExternalMediaPlayback } from '../call-log-entry-external-media-playback';
import { CallLogEntryExternalMediaPlaybackFailed } from '../call-log-entry-external-media-playback-failed';
import { CallLogEntryExternalMediaDownloaded } from '../call-log-entry-external-media-downloaded';
import { CallLogEntryExternalMediaCacheHit } from '../call-log-entry-external-media-cache-hit';
import { CallLogEntryPlaybackStopped } from '../call-log-entry-playback-stopped';
import { CallLogEntryWebhookRequestSent } from '../call-log-entry-webhook-request-sent';
import { CallLogEntryWebhookResponseReceived } from '../call-log-entry-webhook-response-received';
import { CallLogEntryWebhookProcessingFailed } from '../call-log-entry-webhook-processing-failed';
import { CallLogEntryHangupRequested } from '../call-log-entry-hangup-requested';
import { CallLogEntryIncomingCallAnswered } from '../call-log-entry-incoming-call-answered';
import { CallLogEntryCallAddedToBridge } from '../call-log-entry-call-added-to-bridge';
import { CallLogEntryBatchCalloutApiRequest } from '../call-log-entry-batch-callout-api-request';
import { CallLogEntryBatchCalloutApiResponse } from '../call-log-entry-batch-callout-api-response';
import { CallLogEntryBatchCalloutSessionInitiated } from '../call-log-entry-batch-callout-session-initiated';
import { CallLogEntryPatchApiRequest } from '../call-log-entry-patch-api-request';
import { CallLogEntryMenuStarted } from '../call-log-entry-menu-started';
import { CallLogEntryDtmfReceived } from '../call-log-entry-dtmf-received';
import { CallLogEntryMenuInputMatched } from '../call-log-entry-menu-input-matched';
import { CallLogEntryMenuInputFailed } from '../call-log-entry-menu-input-failed';
import { CallLogEntryMenuTimeout } from '../call-log-entry-menu-timeout';
import { CallLogEntryDuplicateMessagesName } from '../call-log-entry-duplicate-messages-name';
import { CallLogEntryDuplicateRecordingName } from '../call-log-entry-duplicate-recording-name';
import { CallLogEntryDuplicateCallName } from '../call-log-entry-duplicate-call-name';
import { CallLogEntryMessageAlreadyStopped } from '../call-log-entry-message-already-stopped';
import { CallLogEntryAmdNoBeep } from '../call-log-entry-amd-no-beep';
import { CallLogEntryAmdFailed } from '../call-log-entry-amd-failed';
import { CallLogEntryVoiceRelayCallConnected } from '../call-log-entry-voice-relay-call-connected';
import { CallLogEntryVoiceRelayCallDisconnected } from '../call-log-entry-voice-relay-call-disconnected';
import { CallLogEntryVoiceRelayCallFailed } from '../call-log-entry-voice-relay-call-failed';
import { CallLogEntryVoiceRelayTtsVoiceNotFound } from '../call-log-entry-voice-relay-tts-voice-not-found';
import { CallLogEntryStreamCallConnected } from '../call-log-entry-stream-call-connected';
import { CallLogEntryStreamCallDisconnected } from '../call-log-entry-stream-call-disconnected';
import { CallLogEntryStreamCallFailed } from '../call-log-entry-stream-call-failed';

/** A call log entry. Each entry matches the schema selected by its `code`. */
export type CallLogEntry =
  CallLogEntryCalloutApiRequest
  | CallLogEntryCalloutApiResponse
  | CallLogEntryAmdCommandExecuted
  | CallLogEntryAmdResult
  | CallLogEntryAmdBeep
  | CallLogEntryCallIncoming
  | CallLogEntryCallInitiated
  | CallLogEntryDialing
  | CallLogEntryCallAnswered
  | CallLogEntryCallEnded
  | CallLogEntryCallFailed
  | CallLogEntryCallFlowPaused
  | CallLogEntryRecordingStarted
  | CallLogEntryRecordingFinished
  | CallLogEntryRecordingFailed
  | CallLogEntryRecordingStopped
  | CallLogEntryRecordingNotFound
  | CallLogEntryRecordingDelivered
  | CallLogEntryRecordingDeliveryFailed
  | CallLogEntryRecordingProcessingRetry
  | CallLogEntryTranscriptionDelivered
  | CallLogEntryTranscriptionDeliveryFailed
  | CallLogEntryTranscriptionProcessingRetry
  | CallLogEntryRecordingDeliveryNotification
  | CallLogEntryTtsPlayback
  | CallLogEntryTtsPlaybackFailed
  | CallLogEntryExternalMediaPlayback
  | CallLogEntryExternalMediaPlaybackFailed
  | CallLogEntryExternalMediaDownloaded
  | CallLogEntryExternalMediaCacheHit
  | CallLogEntryPlaybackStopped
  | CallLogEntryWebhookRequestSent
  | CallLogEntryWebhookResponseReceived
  | CallLogEntryWebhookProcessingFailed
  | CallLogEntryHangupRequested
  | CallLogEntryIncomingCallAnswered
  | CallLogEntryCallAddedToBridge
  | CallLogEntryBatchCalloutApiRequest
  | CallLogEntryBatchCalloutApiResponse
  | CallLogEntryBatchCalloutSessionInitiated
  | CallLogEntryPatchApiRequest
  | CallLogEntryMenuStarted
  | CallLogEntryDtmfReceived
  | CallLogEntryMenuInputMatched
  | CallLogEntryMenuInputFailed
  | CallLogEntryMenuTimeout
  | CallLogEntryDuplicateMessagesName
  | CallLogEntryDuplicateRecordingName
  | CallLogEntryDuplicateCallName
  | CallLogEntryMessageAlreadyStopped
  | CallLogEntryAmdNoBeep
  | CallLogEntryAmdFailed
  | CallLogEntryVoiceRelayCallConnected
  | CallLogEntryVoiceRelayCallDisconnected
  | CallLogEntryVoiceRelayCallFailed
  | CallLogEntryVoiceRelayTtsVoiceNotFound
  | CallLogEntryStreamCallConnected
  | CallLogEntryStreamCallDisconnected
  | CallLogEntryStreamCallFailed;
