import { SmsRequestEventResponse } from '../sms-request-event-response';
import { FlashCallRequestEventResponse } from '../flashcall-request-event-response';
import { PhoneCallRequestEventResponse } from '../phonecall-request-event-response';
import { WhatsAppRequestEventResponse } from '../whatsapp-request-event-response';
import { EmailRequestEventResponse } from '../email-request-event-response';

export type VerificationRequestEventResponse = SmsRequestEventResponse
  | FlashCallRequestEventResponse
  | PhoneCallRequestEventResponse
  | WhatsAppRequestEventResponse
  | EmailRequestEventResponse;
