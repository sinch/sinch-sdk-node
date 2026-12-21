import { SvamlApi } from './svaml-api';
import {
  DescribeSvamlRequestData,
  SvamlDescriptionResponse,
  ValidateBatchSvamlRequestData,
  ValidateCallSvamlRequestData,
  ValidateSvamlRequestData,
  ValidateSvamlResponse,
} from '../../../models/v2';

export class SvamlApiFixture implements Partial<Readonly<SvamlApi>> {

  /**
   * Fixture associated to function describe
   */
  public describe: jest.Mock<Promise<SvamlDescriptionResponse>, [DescribeSvamlRequestData]> = jest.fn();
  /**
   * Fixture associated to function validate
   */
  public validate: jest.Mock<Promise<ValidateSvamlResponse>, [ValidateSvamlRequestData]> = jest.fn();
  /**
   * Fixture associated to function validateCall
   */
  public validateCall: jest.Mock<Promise<ValidateSvamlResponse>, [ValidateCallSvamlRequestData]> = jest.fn();
  /**
   * Fixture associated to function validateBatch
   */
  public validateBatch: jest.Mock<Promise<ValidateSvamlResponse>, [ValidateBatchSvamlRequestData]> = jest.fn();
}
