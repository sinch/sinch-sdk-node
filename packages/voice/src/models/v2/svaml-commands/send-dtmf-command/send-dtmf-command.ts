/**
 * Sends a single DTMF (Dual-Tone Multi-Frequency) tone or a sequence of DTMF tones over the audio channel of a call leg.  This is a non-blocking command — execution continues to the next command in the sequence immediately while the tones, including any `w` delays, are played in parallel.
 */
export interface SendDtmfCommand {
  /** Send DTMF tones. */
  command: 'sendDtmf';
  /**
   * A single or multiple DTMF tones. Valid tones are the digits `0`-`9`, `*` and `#`.
   * The character `w` adds a 500 ms delay before the next tone in the sequence (at most 10 `w` characters).
   * The sequence must be between 1 and 30 characters long, including `w` characters, and must contain at least one DTMF tone.
   */
  sequence: string;
  /**
   * Name of the call leg to send the tones to, as set by `callName` in the `dial` command.
   * If omitted, the tones are sent to the current call leg.
   */
  callName?: string;
}
/** Validation regex for sequence */
export const dtmfSequencePattern = /^(?=.*[0-9*#])(?:[0-9*#]*w){0,10}[0-9*#]*$/;
