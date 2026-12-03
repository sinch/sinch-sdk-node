import { AppMessage } from '../../app-message';
import { ChannelIdentity } from '../../channel-identity';
import { ProcessingMode } from '../../enums';

export interface MessageObservedEventItem {
  /** The ID Conversation API gave the stored message. */
  id?: string;
  /** The direction of the message, it's always TO_CONTACT for observed messages. */
  direction?: 'TO_CONTACT';
  /** @see AppMessage */
  app_message?: AppMessage;
  /** @see ChannelIdentity */
  channel_identity?: ChannelIdentity;
  /** The ID of the conversation this message is part of. */
  conversation_id?: string;
  /** The ID of the contact. */
  contact_id?: string;
  /** Metadata specific to the underlying channel. It's empty for observed messages. */
  metadata?: string;
  /** Timestamp marking when the business sent the message, as reported by the channel. */
  accept_time?: Date;
  /** The sender the business sent the message from. For WhatsApp, the sender ID of the app's WhatsApp channel credentials. */
  sender_id?: string;
  /** @see ProcessingMode */
  processing_mode?: ProcessingMode;
  /** Flag for whether this message was injected. It's always false for observed messages. */
  injected?: boolean;
}
