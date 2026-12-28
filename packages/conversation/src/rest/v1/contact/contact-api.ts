import {
  ApiListPromise,
  buildPageResultPromise,
  createIteratorMethodsForPagination,
  PaginatedApiProperties,
  PaginationEnum,
  RequestBody,
} from '@sinch/sdk-client';
import {
  Contact,
  ContactId,
  CreateContactRequestData,
  DeleteContactRequestData,
  GetChannelProfileRequestData,
  GetChannelProfileResponse,
  GetContactRequestData,
  IdentifiedBy,
  IdentityConflict,
  ListContactsRequestData,
  ListIdentityConflictsRequestData,
  MergeContactRequestData,
  Recipient,
  UpdateContactRequestData,
} from '../../../models';
import { ConversationDomainApi } from '../conversation-domain-api';
import { LazyConversationApiClient } from '../conversation-service';
export class ContactApi extends ConversationDomainApi {

  /** @internal */
  constructor(lazyApiClient: LazyConversationApiClient) {
    super(lazyApiClient, 'ContactApi');
  }

  /**
   * Create a Contact
   * Most Conversation API contacts are [created automatically](https://developers.sinch.com/docs/conversation/contact-management/) when a message is sent to a new recipient. You can also create a new contact manually using this API call.
   * @param { CreateContactRequestData } data - The data to provide to the API call.
   */
  public async create(data: CreateContactRequestData): Promise<Contact> {
    const getParams = this.client.extractQueryParams<CreateContactRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody
      = data['contactCreateRequestBody'] ? JSON.stringify(data['contactCreateRequestBody']) : '{}';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts`;

    const requestOptions = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<Contact>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'CreateContact',
    });
  }

  /**
   * Delete a Contact
   * Delete a contact as specified by the contact ID.
   * @param { DeleteContactRequestData } data - The data to provide to the API call.
   */
  public async delete(data: DeleteContactRequestData): Promise<any> {
    const getParams = this.client.extractQueryParams<DeleteContactRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts/${data['contact_id']}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'DELETE', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<any>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'DeleteContact',
    });
  }

  /**
   * Get Channel Profile
   * Get user profile from a specific channel. Only supported on 'MESSENGER', 'INSTAGRAM', 'VIBER', and 'LINE' channels.
   * Note that, in order to retrieve a WhatsApp display name, you can use the Get a Contact or List Contacts operations, which will populate the 'display_name' field of each returned contact with the WhatsApp display name (if the name is already stored on the server and the 'display_name' field has not been overwritten by the user).
   *
   * Channel support for profile fields:
   *
   * | Channel   | `profile_name` | `timezone` | `gender` | `locale` |
   * | --------- | -------------- | ---------- | -------- | -------- |
   * | MESSENGER | ✓              | ✓          | ✓        | ✓        |
   * | INSTAGRAM | ✓              | X          | X        | X        |
   * | VIBER     | ✓              | X          | X        | X        |
   * | LINE      | ✓              | X          | X        | X        |
   * @param { GetChannelProfileRequestData<Recipient> } data - The data to provide to the API call.
   */
  public async getChannelProfile(data: GetChannelProfileRequestData<Recipient>): Promise<GetChannelProfileResponse> {
    return this.getChannelProfileForRecipient(data, 'GetChannelProfile');
  }

  /**
   * Get Channel Profile by contact ID
   * Get user profile from a specific channel for a recipient identified by its contact ID. Only supported on 'MESSENGER', 'INSTAGRAM', 'VIBER', and 'LINE' channels. See `getChannelProfile()` for the profile fields supported by each channel.
   * @param { GetChannelProfileRequestData<ContactId> } data - The data to provide to the API call.
   */
  public async getChannelProfileByContactId(
    data: GetChannelProfileRequestData<ContactId>,
  ): Promise<GetChannelProfileResponse> {
    return this.getChannelProfileForRecipient(data, 'GetChannelProfileByContactId');
  }

  /**
   * Get Channel Profile by channel identity
   * Get user profile from a specific channel for a recipient identified by its channel identities. Only supported on 'MESSENGER', 'INSTAGRAM', 'VIBER', and 'LINE' channels. See `getChannelProfile()` for the profile fields supported by each channel.
   * @param { GetChannelProfileRequestData<IdentifiedBy> } data - The data to provide to the API call.
   */
  public async getChannelProfileByChannelIdentity(
    data: GetChannelProfileRequestData<IdentifiedBy>,
  ): Promise<GetChannelProfileResponse> {
    return this.getChannelProfileForRecipient(data, 'GetChannelProfileByChannelIdentity');
  }

  private async getChannelProfileForRecipient(
    data: GetChannelProfileRequestData<Recipient>,
    operationId: string,
  ): Promise<GetChannelProfileResponse> {
    const getParams = this.client.extractQueryParams<GetChannelProfileRequestData<Recipient>>(
      data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody
      = data['getChannelProfileRequestBody'] ? JSON.stringify(data['getChannelProfileRequestBody']) : '{}';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts:getChannelProfile`;

    const requestOptions = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<GetChannelProfileResponse>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId,
    });
  }

  /**
   * Get a Contact
   * Returns a specific contact as specified by the contact ID. Note the following:
   *  - If a WhatsApp contact is returned, the `display_name` field of that contact may be populated with the WhatsApp display name (if the name is already stored on the server and the `display_name` field has not been overwritten by the user).
   *  - If you receive an Inbound Message callback for an MO message on the Instagram channel, the corresponding payload will not include the Instagram username. You may use the `contact_id` and `channel_identity` values included in the callback to retrieve the username (detailed in the `display_name` field) with this Conversation API operation.
   * @param { GetContactRequestData } data - The data to provide to the API call.
   */
  public async get(data: GetContactRequestData): Promise<Contact> {
    const getParams = this.client.extractQueryParams<GetContactRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts/${data['contact_id']}`;

    const requestOptions = await this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<Contact>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'GetContact',
    });
  }

  /**
   * List Contacts
   * List all contacts in the project. Note that, if a WhatsApp contact is returned, the &#x60;display_name&#x60; field of that contact may be populated with the WhatsApp display name (if the name is already stored on the server and the &#x60;display_name&#x60; field has not been overwritten by the user).
   * @param { ListContactsRequestData } data - The data to provide to the API call.
   * @return {ApiListPromise<Contact>}
   */
  public list(data?: ListContactsRequestData): ApiListPromise<Contact> {
    const getParams = this.client.extractQueryParams<ListContactsRequestData>(
      data ?? {},
      ['page_size', 'page_token', 'external_id', 'channel', 'identity']);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts`;

    const requestOptionsPromise = this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);

    const operationProperties: PaginatedApiProperties = {
      pagination: PaginationEnum.TOKEN2,
      apiName: this.apiName,
      operationId: 'ListContacts',
      dataKey: 'contacts',
    };

    // Create the promise containing the response wrapped as a PageResult
    const listPromise = buildPageResultPromise<Contact>(
      this.client,
      requestOptionsPromise,
      operationProperties);

    // Add properties to the Promise to offer the possibility to use it as an iterator
    Object.assign(
      listPromise,
      createIteratorMethodsForPagination<Contact>(
        this.client, requestOptionsPromise, listPromise, operationProperties),
    );

    return listPromise as ApiListPromise<Contact>;
  }

  /**
   * Lists Contact Identity Conflicts
   * Lists contact identity conflicts across supported SIM-based channels (SMS, MMS, RCS). Use this to identify contact records sharing the same identity (e.g., phone number), which must be resolved before enabling the Unified Contact ID feature.
   * @param { ListIdentityConflictsRequestData } data - The data to provide to the API call.
   * @return {ApiListPromise<IdentityConflict>}
   */
  public listIdentityConflicts(data: ListIdentityConflictsRequestData): ApiListPromise<IdentityConflict> {
    const getParams = this.client.extractQueryParams<ListIdentityConflictsRequestData>(
      data,
      ['page_size', 'page_token']);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = '';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts:identityConflicts`;

    const requestOptionsPromise = this.client.prepareOptions(basePathUrl, 'GET', getParams, headers, body || undefined);

    const operationProperties: PaginatedApiProperties = {
      pagination: PaginationEnum.TOKEN2,
      apiName: this.apiName,
      operationId: 'ListIdentityConflicts',
      dataKey: 'conflicts',
    };

    // Create the promise containing the response wrapped as a PageResult
    const listPromise = buildPageResultPromise<IdentityConflict>(
      this.client,
      requestOptionsPromise,
      operationProperties);

    // Add properties to the Promise to offer the possibility to use it as an iterator
    Object.assign(
      listPromise,
      createIteratorMethodsForPagination<IdentityConflict>(
        this.client, requestOptionsPromise, listPromise, operationProperties),
    );

    return listPromise as ApiListPromise<IdentityConflict>;
  }

  /**
   * Merge two Contacts
   * The remaining contact will contain all conversations that the removed contact did. If both contacts had conversations within the same App, messages from the removed contact will be merged into corresponding active conversations in the destination contact. Channel identities will be moved from the source contact to the destination contact only for channels that weren\&#39;t present there before. Moved channel identities will be placed at the bottom of the channel priority list. Optional fields from the source contact will be copied only if corresponding fields in the destination contact are empty. The contact being removed cannot be referenced after this call.
   * @param { MergeContactRequestData } data - The data to provide to the API call.
   */
  public async mergeContact(data: MergeContactRequestData): Promise<Contact> {
    const getParams = this.client.extractQueryParams<MergeContactRequestData>(data, [] as never[]);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['mergeContactRequestBody'] ? JSON.stringify(data['mergeContactRequestBody']) : '{}';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts/${data['destination_id']}:merge`;

    const requestOptions = await this.client.prepareOptions(basePathUrl, 'POST', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<Contact>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'MergeContact',
    });
  }

  /**
   * Update a Contact
   * Updates a contact as specified by the contact ID.
   * @param { UpdateContactRequestData } data - The data to provide to the API call.
   */
  public async update(data: UpdateContactRequestData): Promise<Contact> {
    const getParams = this.client.extractQueryParams<UpdateContactRequestData>(data, ['update_mask']);
    const headers: { [key: string]: string | undefined } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const body: RequestBody = data['updateContactRequestBody']
      ? JSON.stringify(data['updateContactRequestBody'])
      : '{}';
    const basePathUrl = `${this.client.apiClientOptions.hostname}/v1/projects/${this.client.apiClientOptions.projectId}/contacts/${data['contact_id']}`;

    const requestOptions
      = await this.client.prepareOptions(basePathUrl, 'PATCH', getParams, headers, body || undefined);
    const url = this.client.prepareUrl(requestOptions.hostname, requestOptions.queryParams);

    return this.client.processCall<Contact>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'UpdateContact',
    });
  }

}
