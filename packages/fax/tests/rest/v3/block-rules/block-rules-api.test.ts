import { SinchClientParameters, resolveClientParameters } from '@sinch/sdk-client';
import {
  BlockRulesApi,
  BlockRulesApiFixture,
  Fax,
  LazyFaxApiClient,
} from '../../../../src';

const rule: Fax.FaxBlockRule = {
  id: '01K8F3M2Q7ZQ5V8N4T6R2Y1C9D',
  projectId: '3acb7ae1-cf3d-4112-ba5e-3a9d8c71cd47',
  numberPattern: '+1415555',
  direction: 'both',
  inbound: true,
  outbound: true,
  enabled: true,
  notes: 'Unwanted sender range',
  createdAt: new Date('2026-10-27T15:04:05Z'),
  updatedAt: new Date('2026-10-27T15:04:05Z'),
};

describe('BlockRulesApi', () => {
  let blockRulesApi: BlockRulesApi;
  let fixture: BlockRulesApiFixture;
  let credentials: SinchClientParameters;

  beforeEach(() => {
    fixture = new BlockRulesApiFixture();
    credentials = {
      projectId: 'PROJECT_ID',
      keyId: 'KEY_ID',
      keySecret: 'KEY_SECRET',
    };
    const lazyClient = new LazyFaxApiClient(resolveClientParameters(credentials));
    blockRulesApi = new BlockRulesApi(lazyClient);
  });

  describe('listFaxBlockRules', () => {
    it('should make a GET request to list number blocking rules', async () => {
      const requestData: Fax.ListFaxBlockRulesRequestData = {
        enabled: true,
        direction: 'outbound',
        numberPattern: '+1415',
      };
      const expectedResponse = {
        data: [rule],
        hasNextPage: false,
        nextPageValue: '',
        nextPage: jest.fn(),
      };

      fixture.list.mockResolvedValue(expectedResponse);
      blockRulesApi.list = fixture.list;
      const response = await blockRulesApi.list(requestData);

      expect(response).toEqual(expectedResponse);
      expect(fixture.list).toHaveBeenCalledWith(requestData);
    });
  });

  describe('createFaxBlockRule', () => {
    it('should make a POST request to create a number blocking rule', async () => {
      const requestData: Fax.CreateFaxBlockRuleRequestData = {
        createFaxBlockRuleRequestBody: {
          numberPattern: '+1415555',
          inbound: true,
          outbound: true,
          enabled: true,
          notes: 'Unwanted sender range',
        },
      };
      const expectedResponse: Fax.FaxBlockRuleResponse = { faxBlockRule: rule };

      fixture.create.mockResolvedValue(expectedResponse);
      blockRulesApi.create = fixture.create;
      const response = await blockRulesApi.create(requestData);

      expect(response).toEqual(expectedResponse);
      expect(fixture.create).toHaveBeenCalledWith(requestData);
    });
  });

  describe('getFaxBlockRule', () => {
    it('should make a GET request to get a number blocking rule', async () => {
      const requestData: Fax.GetFaxBlockRuleRequestData = { id: rule.id! };
      const expectedResponse: Fax.FaxBlockRuleResponse = { faxBlockRule: rule };

      fixture.get.mockResolvedValue(expectedResponse);
      blockRulesApi.get = fixture.get;
      const response = await blockRulesApi.get(requestData);

      expect(response).toEqual(expectedResponse);
      expect(fixture.get).toHaveBeenCalledWith(requestData);
    });
  });

  describe('updateFaxBlockRule', () => {
    it('should make a PUT request to update a number blocking rule', async () => {
      const requestData: Fax.UpdateFaxBlockRuleRequestData = {
        id: rule.id!,
        updateFaxBlockRuleRequestBody: { enabled: false },
      };
      const expectedResponse: Fax.FaxBlockRuleResponse = {
        faxBlockRule: { ...rule, enabled: false },
      };

      fixture.update.mockResolvedValue(expectedResponse);
      blockRulesApi.update = fixture.update;
      const response = await blockRulesApi.update(requestData);

      expect(response).toEqual(expectedResponse);
      expect(fixture.update).toHaveBeenCalledWith(requestData);
    });
  });

  describe('patchUpdateFaxBlockRule', () => {
    it('should make a PATCH request to update a number blocking rule', async () => {
      const requestData: Fax.PatchFaxBlockRuleRequestData = {
        id: rule.id!,
        patchFaxBlockRuleRequestBody: { enabled: false, notes: null },
      };
      const expectedResponse: Fax.FaxBlockRuleResponse = {
        faxBlockRule: { ...rule, enabled: false },
      };

      fixture.patch.mockResolvedValue(expectedResponse);
      blockRulesApi.patch = fixture.patch;
      const response = await blockRulesApi.patch(requestData);

      expect(response).toEqual(expectedResponse);
      expect(fixture.patch).toHaveBeenCalledWith(requestData);
    });
  });

  describe('deleteFaxBlockRule', () => {
    it('should make a DELETE request to delete a number blocking rule', async () => {
      const requestData: Fax.DeleteFaxBlockRuleRequestData = { id: rule.id! };

      fixture.delete.mockResolvedValue(undefined);
      blockRulesApi.delete = fixture.delete;
      const response = await blockRulesApi.delete(requestData);

      expect(response).toEqual(undefined);
      expect(fixture.delete).toHaveBeenCalledWith(requestData);
    });
  });
});
