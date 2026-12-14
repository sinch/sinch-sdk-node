import { FaxBlockRuleDirection } from '../enums';

/**
 * A rule that blocks faxes to or from a phone number or prefix.
 * Fields with no value are left out of responses.
 */
export interface FaxBlockRule {
  /** The ID of the rule. */
  id?: string;
  /**
   * One of your Sinch fax numbers in this project, in E.164 format.
   * When set, the rule only applies to faxes sent from or received on this number.
   * When left out, the rule applies to every number in the project.
   */
  faxNumber?: string;
  /** The project the rule belongs to. */
  projectId?: string;
  /**
   * The number to block in E.164 format, or a prefix of one, starting with `+`.
   * For example `+44` blocks every UK number, `+1415` every number starting with +1 415,
   * and `+14155551234` one number.
   */
  numberPattern?: string;
  /** Which directions the rule blocks, worked out from `inbound` and `outbound`. */
  direction?: FaxBlockRuleDirection;
  /** Block faxes received from the number. At least one of `inbound` and `outbound` must be `true`. */
  inbound?: boolean;
  /** Block faxes sent to the number. At least one of `inbound` and `outbound` must be `true`. */
  outbound?: boolean;
  /** The rule only blocks faxes while this is `true`. Defaults to `true`. */
  enabled?: boolean;
  /** Your own notes about the rule. */
  notes?: string;
  /** When the rule was created, in UTC. */
  createdAt?: Date;
  /** When the rule was last changed, in UTC. */
  updatedAt?: Date;
}

/**
 * Body for creating a number blocking rule. `numberPattern` is required.
 */
export interface CreateFaxBlockRuleRequest {
  /** The number or prefix to block, in E.164 format, starting with `+`. */
  numberPattern: string;
  /** Optional Sinch fax number that limits the rule. */
  faxNumber?: string;
  /** Block faxes received from the number. */
  inbound?: boolean;
  /** Block faxes sent to the number. */
  outbound?: boolean;
  /** The rule only blocks faxes while this is `true`. Defaults to `true`. */
  enabled?: boolean;
  /** Your own notes about the rule. */
  notes?: string;
}

/**
 * A number blocking rule wrapped as returned by create, get, and update.
 */
export interface FaxBlockRuleResponse {
  /** @see FaxBlockRule */
  faxBlockRule?: FaxBlockRule;
}
