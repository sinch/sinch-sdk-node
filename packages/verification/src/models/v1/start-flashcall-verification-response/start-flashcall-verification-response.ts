import { LinksObject } from '../links-object';
import { WithAdditionalProperties } from '@sinch/sdk-client';

export interface StartFlashCallVerificationResponse {

  /** Verification identifier used to query for status. */
  id?: string;
  /** The value of the method used for the Verification. For Flashcall Verifications, this will always be `flashCall`. */
  method?: 'flashcall';
  /**
   * The response contains the `cliFilter` and `interceptionTimeout` properties.
   * When the number can be described as a range, it also contains the `countryCode`, `cliPrefix`, `cliStartRange` and `cliEndRange` properties,
   * which map to the Android Incoming Call Retriever API's `IncomingCallRetrieverRequest`. The four are either all present or all left out.
   */
  flashCall?: FlashCallContent;
  /** @see LinksObject */
  _links?: LinksObject[];
}

interface FlashCallContent extends WithAdditionalProperties {

  /** Filter that should be applied for incoming calls to intercept the flash call. */
  cliFilter: string;
  /** Country calling code of the incoming flashcall number, without the leading `+`. Present together with `cliPrefix`, `cliStartRange` and `cliEndRange`. */
  countryCode?: string;
  /** Digits of the incoming flashcall number between the country code and the range. Can be empty. */
  cliPrefix?: string;
  /** Lowest value (inclusive) of the last digits of the incoming flashcall number, with leading zeros. Up to 9 digits, the same length as `cliEndRange`. */
  cliStartRange?: string;
  /** Highest value (inclusive) of the last digits of the incoming flashcall number. Up to 9 digits, the same length as `cliStartRange`. */
  cliEndRange?: string;
  /** Amount of seconds client should wait for the flash call. */
  interceptionTimeout: number;
  /** The time in seconds allowed for reporting the code after which the verification will expire. */
  reportTimeout?: number;
  /** Used by the mobile SDKs, this setting makes the handset deny the flash call after the set time in seconds. */
  denyCallAfter?: number;
}
