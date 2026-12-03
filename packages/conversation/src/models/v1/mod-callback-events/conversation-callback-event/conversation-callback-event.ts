import { WebhookTrigger } from '../../webhook-trigger';

export interface ConversationCallbackEvent {
  /** Id of the subscribed app. */
  app_id: string;
  /** Timestamp marking when the channel callback was accepted/received by the Conversation API. */
  accepted_time?: Date;
  /** Timestamp of the event as provided by the underlying channels. */
  event_time?: Date;
  /** The project ID of the app which has subscribed for the callback. */
  project_id: string;
  /** Context-dependent metadata. Refer to specific callback's documentation for exact information provided. */
  message_metadata?: string;
  /** The value provided in field correlation_id of a send message request. */
  correlation_id?: string;
  /** Additional metadata that might be provided by a channel. See specific channel's documentation for details. */
  channel_metadata?: object;
  /** Name of the trigger responsible for this event. */
  trigger: WebhookTrigger;
}
