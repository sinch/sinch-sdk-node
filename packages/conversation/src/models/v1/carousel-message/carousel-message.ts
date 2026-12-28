import { CardMessageItem } from '../card-message';
import { Choice } from '../choice';

/**
 * Field containing a Carrousel Message.
 */
export interface CarouselMessage {
  /** Message containing a list of cards often rendered horizontally on supported channels. */
  carousel_message: CarouselMessageItem;
}

/**
 * Message containing a list of cards often rendered horizontally on supported channels.
 */
export interface CarouselMessageItem {
  /** A list of cards. Supports up to 10 cards. WhatsApp media carousels require 2 to 10 cards; product carousels support 1 to 10. */
  cards: CardMessageItem[];
  /** Outer choices on the carousel level. The number of outer choices is limited to 3. Not supported on WhatsApp interactive carousels. */
  choices?: Choice[];
  /** Additional properties. */
  message_properties?: CarouselMessageItemProperties;
}

export interface CarouselMessageItemProperties {
  /** Required for WhatsApp interactive carousels. Sets the message-level body text shown above the cards. Maximum 1024 characters. Ignored for other channels. */
  body_text: string;
  /** Required for WhatsApp product carousels. ID of the Facebook catalog containing the products. Ignored for other channels. */
  catalog_id?: string;
}
