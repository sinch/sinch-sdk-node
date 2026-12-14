import { ApiListPromise } from '@sinch/sdk-client';
import {
  CreateFaxBlockRuleRequestData,
  DeleteFaxBlockRuleRequestData,
  FaxBlockRule,
  FaxBlockRuleResponse,
  GetFaxBlockRuleRequestData,
  ListFaxBlockRulesRequestData,
  PatchFaxBlockRuleRequestData,
  UpdateFaxBlockRuleRequestData,
} from '../../../models';
import { BlockRulesApi } from './block-rules-api';

export class BlockRulesApiFixture implements Partial<Readonly<BlockRulesApi>> {

  /**
   * Fixture associated to function list
   */
  public list: jest.Mock<ApiListPromise<FaxBlockRule>, [ListFaxBlockRulesRequestData?]> = jest.fn();
  /**
   * Fixture associated to function create
   */
  public create: jest.Mock<Promise<FaxBlockRuleResponse>, [CreateFaxBlockRuleRequestData]> = jest.fn();
  /**
   * Fixture associated to function get
   */
  public get: jest.Mock<Promise<FaxBlockRuleResponse>, [GetFaxBlockRuleRequestData]> = jest.fn();
  /**
   * Fixture associated to function update
   */
  public update: jest.Mock<Promise<FaxBlockRuleResponse>, [UpdateFaxBlockRuleRequestData]> = jest.fn();
  /**
   * Fixture associated to function patch
   */
  public patch: jest.Mock<Promise<FaxBlockRuleResponse>, [PatchFaxBlockRuleRequestData]> = jest.fn();
  /**
   * Fixture associated to function delete
   */
  public delete: jest.Mock<Promise<void>, [DeleteFaxBlockRuleRequestData]> = jest.fn();
}
