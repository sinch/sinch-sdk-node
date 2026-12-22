import { SvamlCommand } from '../svaml-commands';
import { BatchOptions } from '../batch-options';

/**
 * A SVAML v2 (Sinch Voice Application Markup Language) document describing the call flow of a batch of call sessions.
 * Contains the ordered list of commands to execute, the parameter sets applied to those commands, and optional
 * dispatch options for the batch.
 */
export interface SvamlBatchInput {
  /** The ordered list of SVAML commands to execute for each call of the batch. Contains at least one command. */
  commands: SvamlCommand[];
  /** Values applied to the commands, one set per call of the batch. */
  parameters: { [key: string]: string }[];
  /** Dispatch options for the batch. */
  batchOptions?: BatchOptions;
}
