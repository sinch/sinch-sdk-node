import { SvamlBatchInput } from '../svaml-batch-input';
import { ValidationTypeEnum } from '../validate-svaml-request';

/**
 * Request payload for validating a SVAML Batch document before using it to create a batch of calls.
 *
 * Use `validationType` to control how strictly the payload is checked.
 */
export interface ValidateSvamlBatchRequest {
  /**
   * The SVAML Batch payload to validate. Each parameter set is applied to the commands and the resulting commands
   * are validated. A payload with an empty `commands` array is rejected with `400`.
   */
  svaml: SvamlBatchInput;
  /**
   * Controls how strictly the SVAML payload is validated.
   * `NORMAL` applies the same rules used when creating a batch. Unknown or extra
   * properties are ignored. `STRICT` returns errors for unrecognised or unexpected
   * properties. Defaults to `NORMAL` when omitted.
   */
  validationType?: ValidationTypeEnum;
}
