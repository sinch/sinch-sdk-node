import { resolveClientParameters } from '@sinch/sdk-client';
import {
  LazyVoiceV2ApiClient,
  Voice,
  VoiceV2CallLogsApi,
  VoiceV2CallLogsApiFixture,
} from '../../../../../src';

describe('VoiceV2CallLogsApi', () => {
  let logsApi: VoiceV2CallLogsApi;
  let fixture: VoiceV2CallLogsApiFixture;

  beforeEach(() => {
    fixture = new VoiceV2CallLogsApiFixture();
    const lazyClient = new LazyVoiceV2ApiClient(resolveClientParameters({
      projectId: 'PROJECT_ID',
      keyId: 'KEY_ID',
      keySecret: 'KEY_SECRET',
    }));
    logsApi = new VoiceV2CallLogsApi(lazyClient);
  });

  describe('list', () => {
    it('should make a GET request to list the log entries of a call', async () => {
      // Given
      const requestData: Voice.v2.ListCallLogsRequestData = {
        callId: '01ARZ3NDEKTSV4RRFFQ69G5FAA',
      };
      const expectedResponse: Voice.v2.CallLogListResponse = {
        logs: [
          {
            callId: '01ARZ3NDEKTSV4RRFFQ69G5FAA',
            serviceId: '6e124178-c29d-46a5-943c-5c2ae544aade',
            sessionId: '01BX5ZZKBKACTAV9WEVGEMMVRB',
            eventTime: new Date('2026-01-01T12:00:00.100Z'),
            logLevel: 'INFO',
            code: 'CALL_INITIATED',
            message: 'Call initiated',
            payload: {
              callType: 'PHONE',
              from: '+15551234567',
              to: '+15557654321',
              callName: 'outgoing',
            },
          },
          {
            callId: '01ARZ3NDEKTSV4RRFFQ69G5FAA',
            eventTime: new Date('2026-01-01T12:00:12.000Z'),
            logLevel: 'INFO',
            code: 'CALL_ENDED',
            message: 'Call ended',
            payload: {
              result: 'NOT_ANSWERED',
              reason: 'NOT_AVAILABLE',
            },
          },
        ],
      };

      // When
      fixture.list.mockResolvedValue(expectedResponse);
      logsApi.list = fixture.list;
      const response = await logsApi.list(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.list).toHaveBeenCalledWith(requestData);
    });

    it('should call the logs endpoint of the call', async () => {
      // Given
      jest.spyOn(logsApi.client, 'prepareOptions')
        .mockImplementation(async (hostname, method) => ({ hostname, method, queryParams: {} }) as never);
      const processCallSpy = jest.spyOn(logsApi.client, 'processCall')
        .mockResolvedValue({ logs: [] } as never);

      // When
      await logsApi.list({ callId: '01ARZ3NDEKTSV4RRFFQ69G5FAA' });

      // Then
      expect(processCallSpy.mock.calls[0][0].url).toBe(
        'https://voice.api.sinch.com/v2/projects/PROJECT_ID/calls/01ARZ3NDEKTSV4RRFFQ69G5FAA/logs');
      expect(processCallSpy.mock.calls[0][0].operationId).toBe('listCallLogs');
    });
  });
});
