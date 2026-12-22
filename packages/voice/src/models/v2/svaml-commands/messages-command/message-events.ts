import { SvamlCommand } from '../svaml-command';

/**
 * SVAML commands to execute based on message playback outcomes.
 */
export interface MessageEvents {
  /**
   * Commands to execute when playback of the message sequence ends.
   * `onFinish` is triggered once playback of the sequence has ended, whether all messages were played or playback
   * was interrupted by a `stopMessages` command before the whole sequence was played.
   * If a `stopMessages` command cancels the sequence before its playback starts, the sequence is never played and
   * `onFinish` is not triggered.
   */
  onFinish?: SvamlCommand[];
}
