import { RequestBody } from '@sinch/sdk-client';
import {
  DescribeSvamlRequestData,
  SvamlDescriptionResponse,
  ValidateBatchSvamlRequestData,
  ValidateCallSvamlRequestData,
  ValidateSvamlRequestData,
  ValidateSvamlResponse,
} from '../../../models/v2';
import { VoiceV2DomainApi } from '../voice-v2-domain-api';
import { LazyVoiceV2ApiClient } from '../voice-v2-service';

export class SvamlApi extends VoiceV2DomainApi {

  /** @internal */
  constructor(lazyClient: LazyVoiceV2ApiClient) {
    super(lazyClient, 'SvamlApi');
  }

  /**
   * Describe the call flow from the SVAML payload
   * Understand the structure and flow of a SVAML payload without executing it. Provides a
   * detailed description of the commands, events, and messages defined in the SVAML.
   * @param { DescribeSvamlRequestData } data - The data to provide to the API call.
   */
  public async describe(data: DescribeSvamlRequestData): Promise<SvamlDescriptionResponse> {
    const getParams = this.client.extractQueryParams<DescribeSvamlRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['describeSvamlRequestBody']
      ? JSON.stringify(data['describeSvamlRequestBody'])
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/svaml/describe`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<SvamlDescriptionResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'describeSvaml',
    });
  }

  /**
   * Validate a SVAML payload
   * Check the structure and content of the SVAML commands of a single call.
   * Since 1.10.0, this method sends the request to `POST /svaml/validate/calls`, like {@link validateCall}:
   * the API deprecated `POST /svaml/validate`.
   * @param { ValidateSvamlRequestData } data - The data to provide to the API call.
   * @deprecated Use {@link validateCall} instead. Will be removed in 2.0.
   */
  public async validate(data: ValidateSvamlRequestData): Promise<ValidateSvamlResponse> {
    const getParams = this.client.extractQueryParams<ValidateSvamlRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['validateSvamlRequestBody']
      ? JSON.stringify(data['validateSvamlRequestBody'])
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/svaml/validate/calls`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<ValidateSvamlResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'validateSvaml',
    });
  }

  /**
   * Validate the SVAML payload of a call
   * Check the structure and content of the SVAML commands of a single call to ensure they conform to the expected
   * schema and rules. The payload is validated as it would be when placing a call. Use `validationType` to choose
   * `NORMAL` (same rules as initiating a call) or `STRICT` (errors for unrecognised properties).
   * A payload with an empty `commands` array is rejected with `400`.
   * @param { ValidateCallSvamlRequestData } data - The data to provide to the API call.
   */
  public async validateCall(data: ValidateCallSvamlRequestData): Promise<ValidateSvamlResponse> {
    const getParams = this.client.extractQueryParams<ValidateCallSvamlRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['validateCallSvamlRequestBody']
      ? JSON.stringify(data['validateCallSvamlRequestBody'])
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/svaml/validate/calls`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<ValidateSvamlResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'validateCallSvaml',
    });
  }

  /**
   * Validate the SVAML payload of a batch
   * Check the structure and content of the SVAML commands of a batch of calls to ensure they conform to the expected
   * schema and rules. Each parameter set is applied to the commands and the resulting commands are validated, as it
   * would be when creating a batch. Use `validationType` to choose `NORMAL` (same rules as creating a batch) or
   * `STRICT` (errors for unrecognised properties).
   * A payload with an empty `commands` array is rejected with `400`.
   * @param { ValidateBatchSvamlRequestData } data - The data to provide to the API call.
   */
  public async validateBatch(data: ValidateBatchSvamlRequestData): Promise<ValidateSvamlResponse> {
    const getParams = this.client.extractQueryParams<ValidateBatchSvamlRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['validateBatchSvamlRequestBody']
      ? JSON.stringify(data['validateBatchSvamlRequestBody'])
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/svaml/validate/batches`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<ValidateSvamlResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'validateBatchSvaml',
    });
  }

}
