import { Choice } from '../choice';
import { CardHeight } from '../enums';
import { MediaProperties } from '../media-message';
import { ProductItem } from '../product-item';

/**
 * Field containing a Card Message.
 */
export interface CardMessage {
  /** Message containing text, media, choices, or a product. On WhatsApp, product cards are supported only inside a `carousel_message`. */
  card_message: CardMessageItem;
}

/**
 * Message containing text, media, choices, or a product. On WhatsApp, product cards are supported only inside a `carousel_message`.
 */
export interface CardMessageItem {
  /** You may include choices in your Card Message. The number of choices is limited to 10. */
  choices?: Choice[];
  /** This is an optional description field that is displayed below the title on the card. */
  description?: string;
  /** @see CardHeight */
  height?: CardHeight;
  /** A message containing a media component. */
  media_message?: MediaProperties;
  /** The title of the card message. */
  title?: string;
  /** Optional additional properties. */
  message_properties?: CardMessageItemProperties;
  /**
   * The product represented by this card. This field is currently supported only on WhatsApp `carousel_message` cards; the WhatsApp adapter ignores `product` on a standalone `card_message`.
   * On WhatsApp, only `id` and `marketplace` are used; `id` is the product retailer ID and `marketplace` must be `FACEBOOK`.
   * If any card in a WhatsApp carousel has a product, all cards must have one and `carousel_message.message_properties.catalog_id` is required.
   * Behavior on other channels is not defined.
   */
  product?: ProductItem;
}

export interface CardMessageItemProperties {
  /** Optional. Sets the header for the footer of a WhatsApp reply button message, if there is no media in the message. Ignored for other channels. Ignored if not transcoded to a native WhatsApp message with reply buttons. */
  whatsapp_header?: string;
}
