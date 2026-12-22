import { DescribeSvamlRequest } from '../../describe-svaml-request';
import { ValidateSvamlRequest } from '../../validate-svaml-request';
import { ValidateSvamlBatchRequest } from '../../validate-svaml-batch-request';

export interface DescribeSvamlRequestData {
  /** Request payload for describing a SVAML document before using it in a call. */
  'describeSvamlRequestBody': DescribeSvamlRequest;
}

export interface ValidateSvamlRequestData {
  /** Request payload for validating a SVAML document before using it in a call. */
  'validateSvamlRequestBody': ValidateSvamlRequest;
}

export interface ValidateCallSvamlRequestData {
  /** Request payload for validating a SVAML document before using it to place a call. */
  'validateCallSvamlRequestBody': ValidateSvamlRequest;
}

export interface ValidateBatchSvamlRequestData {
  /** Request payload for validating a SVAML Batch document before using it to create a batch of calls. */
  'validateBatchSvamlRequestBody': ValidateSvamlBatchRequest;
}
