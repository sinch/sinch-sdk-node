import { CallLogEntryBase } from '../call-log-entry-base';

/** DTMF input received during input collection. */
export interface CallLogEntryDtmfReceivedPayload {
  /** The sequence of DTMF characters received. */
  inputSequence: string;
}

/**
 * DTMF input received.
 *
 * Log level: `INFO`. Default message: "DTMF received".
 */
export interface CallLogEntryDtmfReceived extends CallLogEntryBase {
  code: 'DTMF_RECEIVED';
  logLevel: 'INFO';
  payload: CallLogEntryDtmfReceivedPayload;
}
