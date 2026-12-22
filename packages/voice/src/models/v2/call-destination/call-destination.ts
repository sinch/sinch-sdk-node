import { Phone } from '../phone';
import { Sip } from '../sip';
import { Stream } from '../stream';
import { VoiceRelay } from '../voice-relay';

/**
 * Call destination. A phone number, a SIP endpoint, a stream or the Voice Relay service.
 */
export type CallDestination = Phone | Sip | Stream | VoiceRelay;
