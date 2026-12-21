import { IdentityType } from '../../identity';

export interface VerificationStatusByIdRequestData {
  /** The ID of the verification. */
  'id': string;
}
export interface VerificationStatusByIdentityRequestData {
  /** For type `number` use a [E.164](https://support.sinch.com/hc/en-us/articles/52299961578771-E-164)-compatible phone number. For type `email` use the email address. */
  'endpoint': string;
  /** The method of the verification. */
  // TODO v2.0 - Remove 'callout' and 'flashCall' options
  'method': 'sms' | 'callout' | 'phonecall' | 'flashCall' | 'flashcall' | 'whatsapp' | 'email' | string;
  /** The type of the identity. Use `email` for Email verification and `number` for all other methods. Defaults to `email` for the `email` method and to `number` otherwise. */
  'identityType'?: IdentityType | string;
}
export interface VerificationStatusByReferenceRequestData {
  /** The custom reference of the verification. */
  'reference': string;
}
