import { randomUUID } from 'crypto';
import { RequestBody } from '@sinch/sdk-client';
import {
  BatchDetails,
  BatchResponse,
  BatchStopResponse,
  BatchSummary,
  GetBatchCallSummaryRequestData,
  GetBatchDetailsRequestData,
  StartBatchRequestData,
  StopBatchProcessingRequestData,
} from '../../../models/v2';
import { VoiceV2DomainApi } from '../voice-v2-domain-api';
import { LazyVoiceV2ApiClient } from '../voice-v2-service';
import { stringifyCommandsBody } from '../command-list';

export class BatchesApi extends VoiceV2DomainApi {

  /** @internal */
  constructor(lazyClient: LazyVoiceV2ApiClient) {
    super(lazyClient, 'BatchesApi');
  }

  /**
   * Create and initiate a batch of outbound call sessions
   * Create a batch of outbound call sessions associated to the project's default service or to the
   * service specified in the `serviceId` query parameter. The request body contains a single set of SVAML commands
   * describing the call flow, together with one `parameters` entry per call session to queue. Placeholders in the
   * commands (prefixed with `@`) are substituted with the values of the matching `parameters` entry.
   * Each parameter set is applied to the commands and the resulting commands are validated. If no parameter set
   * produces valid commands, the request is rejected with `400`. Otherwise the batch is accepted and only the sessions
   * with valid commands are queued. Each parameter set that produced invalid commands is recorded as a session in the
   * `FAILED` state, with its parameters and no calls. `FAILED` sessions are counted in the summary's `failed` count
   * and listed in the batch details.
   * Queued sessions are initiated asynchronously, paced according to `batchOptions`. A `201` means the batch was
   * accepted and its sessions are queued, not that any call was placed. Follow progress with `voice.v2.batches.get`
   * and `voice.v2.batches.getDetails`.
   * @param { StartBatchRequestData } data - The data to provide to the API call.
   */
  public async start(data: StartBatchRequestData): Promise<BatchResponse> {
    const getParams = this.client.extractQueryParams<StartBatchRequestData>(data, ['serviceId']);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Idempotency-Key': data['Idempotency-Key'] ?? randomUUID(),
    };

    const body: RequestBody = data['startBatchRequestBody']
      ? stringifyCommandsBody(data['startBatchRequestBody'])
      : '{}';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/batches`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<BatchResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'createBatch',
    });
  }

  /**
   * Get a batch summary
   * Retrieve a summary of a batch call operation, including counts of queued, in-progress,
   * completed, expired and failed call sessions.
   * @param { GetBatchCallSummaryRequestData } data - The data to provide to the API call.
   */
  public async get(data: GetBatchCallSummaryRequestData): Promise<BatchSummary> {
    const getParams = this.client.extractQueryParams<GetBatchCallSummaryRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/batches/${data['batchId']}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<BatchSummary>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'getBatchCallSummary',
    });
  }

  /**
   * Get batch details
   * Retrieve per-session details for a batch, including the current state of each call session in the batch. Use this endpoint when individual session-level visibility is needed (for example, to inspect which sessions are `QUEUED`, `IN_PROGRESS`, `COMPLETED`, `EXPIRED` or `FAILED`). Every session in the batch is returned, including `EXPIRED` sessions, which were never initiated because the batch TTL elapsed or the batch was stopped, and `FAILED` sessions, whose parameter set produced invalid commands.
   * @param { GetBatchDetailsRequestData } data - The data to provide to the API call.
   */
  public async getDetails(data: GetBatchDetailsRequestData): Promise<BatchDetails> {
    const getParams = this.client.extractQueryParams<GetBatchDetailsRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/batches/${data['batchId']}/details`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<BatchDetails>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'getBatchDetails',
    });
  }

  /**
   * Stop processing a batch of call sessions
   * Stop processing a batch of call sessions. Despite the `DELETE` method, the batch isn't deleted: its summary and
   * details stay available. Sessions that are still queued are never initiated. They become `EXPIRED` and are counted
   * in the summary's `expired` count, the same way as sessions that reach the batch TTL. The summary has no separate
   * flag for a stopped batch. Calls that are already in progress aren't affected and continue until they end.
   * Returns HTTP 202 with `{ result: 'STOP_REQUESTED' }` when the cancellation request is accepted; it does not delete the batch or hang up in-progress calls.
   * @param { StopBatchProcessingRequestData } data - The data to provide to the API call.
   */
  public async stop(data: StopBatchProcessingRequestData): Promise<BatchStopResponse> {
    const getParams = this.client.extractQueryParams<StopBatchProcessingRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/batches/${data['batchId']}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'DELETE', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<BatchStopResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'stopBatchProcessing',
    });
  }

}
