import { ReasonEnum, SourceEnum, VerificationStatusEnum } from '../enums';
import { Identity } from '../identity';

/** @deprecated Use PhoneCallVerificationReportResponse instead */
export type CalloutVerificationReportResponse = PhoneCallVerificationReportResponse;

export interface PhoneCallVerificationReportResponse {
  /** The unique ID of the verification request. */
  id?: string;
  /** The method of the verification request. This will always be `callout`. */
  method?: 'callout';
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
  /** Shows whether the call is complete or not. */
  callComplete?: boolean;
}
