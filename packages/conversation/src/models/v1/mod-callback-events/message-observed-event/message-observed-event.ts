import { MessageObservedEventItem } from '../message-observed-event-item';
import { ConversationCallbackEvent } from '../conversation-callback-event';

/**
 * This callback notifies the API clients that the business sent a message to a contact outside Conversation API, for example from the WhatsApp Business App on a phone number that is also connected to Conversation API. Conversation API observed the message on the channel and stored it in the contact's conversation. The message was not sent again.
 */
export interface MessageObservedEvent extends ConversationCallbackEvent {
  /** Name of the trigger responsible for this event. */
  trigger: 'MESSAGE_OBSERVED';
  /** @see MessageObservedNotification */
  message_observed_notification?: MessageObservedNotification;
}

export interface MessageObservedNotification {
  /** @see MessageObservedEventItem */
  message?: MessageObservedEventItem;
  /**
   * Where the business sent the message from.
   * - `WHATSAPP_BUSINESS_APP`: The WhatsApp Business App, or one of its companion devices such as WhatsApp Web.
   */
  origin?: 'WHATSAPP_BUSINESS_APP';
}
