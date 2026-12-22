import { ActionEnum, EmailCodeType } from '../../enums';
import { WithAdditionalProperties } from '@sinch/sdk-client';

export interface EmailRequestEventResponse {
  /** Determines whether the verification can be executed. */
  action?: ActionEnum;
  /** @see EmailProperties */
  email?: EmailProperties;
}

export interface EmailProperties extends WithAdditionalProperties {
  /** The Email OTP code that should be used. By default, Sinch generates OTP codes for Email verification. If you want to set your own code, you can specify it in the response to the Verification Request Event. */
  code?: string;
  /** Selects type of code which will be sent to customer */
  codeType?: EmailCodeType;
}
