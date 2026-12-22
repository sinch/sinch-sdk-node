/**
 * Specifies the type of endpoint that will be verified and the particular endpoint. Email verification uses the `email` type; all other methods use the `number` type.
 */
export interface Identity {

  /** The type of the endpoint. Use `email` for Email verification and `number` for all other methods. */
  type: IdentityType;
  /** For type `number` use an [E.164](https://support.sinch.com/hc/en-us/articles/52299961578771-E-164)-compatible phone number. For type `email` use the email address. */
  endpoint: string;
}

export type IdentityType = 'number' | 'email';

/** @deprecated Use IdentityType instead */
export type TypeEnum = IdentityType;
