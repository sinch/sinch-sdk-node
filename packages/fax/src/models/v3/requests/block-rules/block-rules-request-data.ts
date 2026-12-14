import { FaxBlockRuleDirection } from '../../enums';
import { CreateFaxBlockRuleRequest, UpdateFaxBlockRuleRequest } from '../../fax-block-rule';

export interface ListFaxBlockRulesRequestData {
  /** The page to fetch. If not specified, the first page is returned. */
  page?: string;
  /** Number of rules to return on each request. */
  pageSize?: number;
  /** Return only enabled (`true`) or disabled (`false`) rules. */
  enabled?: boolean;
  /**
   * Return only rules that block this direction.
   * `inbound` and `outbound` include rules that block both directions.
   * `both` returns only rules that block both.
   */
  direction?: FaxBlockRuleDirection;
  /** Return rules whose `numberPattern` starts with this value. */
  numberPattern?: string;
  /** Return rules limited to this Sinch fax number, in E.164 format. */
  faxNumber?: string;
}

export interface CreateFaxBlockRuleRequestData {
  /** @see CreateFaxBlockRuleRequest */
  createFaxBlockRuleRequestBody: CreateFaxBlockRuleRequest;
}

export interface GetFaxBlockRuleRequestData {
  /** The ID of the number blocking rule. */
  id: string;
}

export interface UpdateFaxBlockRuleRequestData {
  /** The ID of the number blocking rule. */
  id: string;
  /** Fields to change. Only the fields you send are updated. `null` clears a field. */
  updateFaxBlockRuleRequestBody?: UpdateFaxBlockRuleRequest;
}

export interface PatchFaxBlockRuleRequestData {
  /** The ID of the number blocking rule. */
  id: string;
  /** Fields to change. Only the fields you send are updated. `null` clears a field. */
  patchFaxBlockRuleRequestBody?: UpdateFaxBlockRuleRequest;
}

export interface DeleteFaxBlockRuleRequestData {
  /** The ID of the number blocking rule. */
  id: string;
}
