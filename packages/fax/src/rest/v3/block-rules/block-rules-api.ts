import {
  ApiListPromise,
  buildPageResultPromise,
  createIteratorMethodsForPagination,
  PaginatedApiProperties,
  PaginationEnum,
  RequestBody,
} from '@sinch/sdk-client';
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
import { FaxDomainApi } from '../fax-domain-api';
import { LazyFaxApiClient } from '../fax-service';

export class BlockRulesApi extends FaxDomainApi {

  /** @internal */
  constructor(lazyClient: LazyFaxApiClient) {
    super(lazyClient, 'BlockRulesApi');
  }

  /**
   * List number blocking rules
   * Get a list of the number blocking rules for a project, newest first.
   * @param { ListFaxBlockRulesRequestData } data - The data to provide to the API call.
   * @return {ApiListPromise<FaxBlockRule>}
   */
  public list(data: ListFaxBlockRulesRequestData = {}): ApiListPromise<FaxBlockRule> {
    const getParams = this.client.extractQueryParams<ListFaxBlockRulesRequestData>(
      data, ['page', 'pageSize', 'enabled', 'direction', 'numberPattern', 'faxNumber']);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules`;

    const requestOptionsPromise
      = this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);

    const operationProperties: PaginatedApiProperties = {
      pagination: PaginationEnum.PAGE3,
      apiName: this.apiName,
      operationId: 'ListFaxBlockRules',
      dataKey: 'faxBlockRules',
    };

    const listPromise = buildPageResultPromise<FaxBlockRule>(
      this.client,
      requestOptionsPromise,
      operationProperties);

    Object.assign(
      listPromise,
      createIteratorMethodsForPagination<FaxBlockRule>(
        this.client, requestOptionsPromise, listPromise, operationProperties),
    );

    return listPromise as ApiListPromise<FaxBlockRule>;
  }

  /**
   * Create a number blocking rule
   * The rule takes effect as soon as it is created with `enabled` set to `true`.
   * @param { CreateFaxBlockRuleRequestData } data - The data to provide to the API call.
   */
  public async create(data: CreateFaxBlockRuleRequestData): Promise<FaxBlockRuleResponse> {
    const getParams = this.client.extractQueryParams<CreateFaxBlockRuleRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data.createFaxBlockRuleRequestBody
      ? JSON.stringify(data.createFaxBlockRuleRequestBody)
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<FaxBlockRuleResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'CreateFaxBlockRule',
    });
  }

  /**
   * Get a number blocking rule
   * @param { GetFaxBlockRuleRequestData } data - The data to provide to the API call.
   */
  public async get(data: GetFaxBlockRuleRequestData): Promise<FaxBlockRuleResponse> {
    const getParams = this.client.extractQueryParams<GetFaxBlockRuleRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules/${data.id}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<FaxBlockRuleResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'GetFaxBlockRule',
    });
  }

  /**
   * Update a number blocking rule
   * Only the fields you send are changed. Sending `null` on a field clears that field.
   * @param { UpdateFaxBlockRuleRequestData } data - The data to provide to the API call.
   */
  public async update(data: UpdateFaxBlockRuleRequestData): Promise<FaxBlockRuleResponse> {
    const getParams = this.client.extractQueryParams<UpdateFaxBlockRuleRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data.updateFaxBlockRuleRequestBody
      ? JSON.stringify(data.updateFaxBlockRuleRequestBody)
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules/${data.id}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'PUT', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<FaxBlockRuleResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'UpdateFaxBlockRule',
    });
  }

  /**
   * Update a number blocking rule
   * Only the fields you send are changed. Sending `null` on a field clears that field.
   * @param { PatchFaxBlockRuleRequestData } data - The data to provide to the API call.
   */
  public async patch(data: PatchFaxBlockRuleRequestData): Promise<FaxBlockRuleResponse> {
    const getParams = this.client.extractQueryParams<PatchFaxBlockRuleRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data.patchFaxBlockRuleRequestBody
      ? JSON.stringify(data.patchFaxBlockRuleRequestBody)
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules/${data.id}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'PATCH', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<FaxBlockRuleResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'PatchUpdateFaxBlockRule',
    });
  }

  /**
   * Delete a number blocking rule
   * @param { DeleteFaxBlockRuleRequestData } data - The data to provide to the API call.
   */
  public async delete(data: DeleteFaxBlockRuleRequestData): Promise<void> {
    const getParams = this.client.extractQueryParams<DeleteFaxBlockRuleRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v3/projects/${this.client.apiClientOptions.projectId}/fax_block_rules/${data.id}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'DELETE', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<void>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'DeleteFaxBlockRule',
    });
  }

}
