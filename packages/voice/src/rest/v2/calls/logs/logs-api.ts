import { RequestBody } from '@sinch/sdk-client';
import {
  CallLogListResponse,
  ListCallLogsRequestData,
} from '../../../../models/v2';
import { VoiceV2DomainApi } from '../../voice-v2-domain-api';
import { LazyVoiceV2ApiClient } from '../../voice-v2-service';

export class CallLogsApi extends VoiceV2DomainApi {

  /** @internal */
  constructor(lazyClient: LazyVoiceV2ApiClient) {
    super(lazyClient, 'CallLogsApi');
  }

  /**
   * List call logs by call ID
   * Retrieve the log entries recorded for a call, oldest first. Besides the entries of the call itself, the list
   * includes the entries of the API request that created the call (`CALLOUT_API_REQUEST`, `CALLOUT_API_RESPONSE`)
   * and, for a call created from a batch, the batch entries (`BATCH_CALLOUT_*`).
   * Each entry carries a fixed envelope (`callId`, `serviceId`, `sessionId`, `eventTime`, `logLevel`, `code`,
   * `message`) and a `payload` whose schema is selected by `code`.
   * Entries are written asynchronously, so a call that has just ended may not have all of its entries yet.
   * A call with no recorded logs returns an empty `logs` array.
   * `code` values and payload property names are append-only: ignore unknown `code` values and unknown payload
   * properties.
   * @param { ListCallLogsRequestData } data - The data to provide to the API call.
   */
  public async list(data: ListCallLogsRequestData): Promise<CallLogListResponse> {
    const getParams = this.client.extractQueryParams<ListCallLogsRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl
      = `${this.client.apiClientOptions.hostname}/v2/projects/${this.client.apiClientOptions.projectId}/calls/${data['callId']}/logs`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<CallLogListResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'listCallLogs',
    });
  }
}
