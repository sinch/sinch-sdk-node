import { ReasonEnum, SourceEnum, VerificationStatusEnum } from '../enums';
import { Identity } from '../identity';

export interface SmsVerificationReportResponse {

  /** The unique ID of the verification request. */
  id?: string;
  /** The method of the verification request. This will always be `sms`. */
  method?: 'sms';
  /** The status of the verification request. */
  status?: VerificationStatusEnum;
  /** Displays the reason why a verification has the status `FAIL`, `DENIED`, `ABORTED`, or `ERROR`. */
  reason?: ReasonEnum;
  /** @deprecated The reference ID that was optionally passed together with the verification request. */
  reference?: string;
  /** @deprecated Free text that the client is sending, used to show if the call/SMS was intercepted or not. */
  source?: SourceEnum;
  /** @deprecated @see Identity */
  identity?: Identity;
}

/** @deprecated Use SmsVerificationReportResponse instead */
export type SMSVerificationReportResponse = SmsVerificationReportResponse;
