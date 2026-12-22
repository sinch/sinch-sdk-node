import { resolveClientParameters } from '@sinch/sdk-client';
import {
  LazyVoiceV2ApiClient,
  Voice,
  VoiceV2SvamlApi,
  VoiceV2SvamlApiFixture,
} from '../../../../src';

describe('VoiceV2SvamlApi', () => {
  let svamlApi: VoiceV2SvamlApi;
  let fixture: VoiceV2SvamlApiFixture;

  const sampleSvaml: Voice.v2.SvamlInput = {
    callName: 'incoming',
    commands: [
      {
        command: 'answer',
      },
      {
        command: 'messages',
        messages: [
          {
            type: 'SAY',
            say: {
              text: 'Welcome to ACME support.',
              voiceName: 'Emma',
            },
          },
        ],
      },
    ],
  };

  beforeEach(() => {
    fixture = new VoiceV2SvamlApiFixture();
    const lazyClient = new LazyVoiceV2ApiClient(resolveClientParameters({
      projectId: 'PROJECT_ID',
      keyId: 'KEY_ID',
      keySecret: 'KEY_SECRET',
    }));
    svamlApi = new VoiceV2SvamlApi(lazyClient);
  });

  describe('describeSvaml', () => {
    it('should make a POST request to describe a SVAML payload', async () => {
      // Given
      const requestData: Voice.v2.DescribeSvamlRequestData = {
        describeSvamlRequestBody: {
          svaml: sampleSvaml,
        },
      };
      const expectedResponse: Voice.v2.SvamlDescriptionResponse = {
        description: 'The call is answered and a TTS message is played using the voice Emma.',
      };

      // When
      fixture.describe.mockResolvedValue(expectedResponse);
      svamlApi.describe = fixture.describe;
      const response = await svamlApi.describe(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.describe).toHaveBeenCalledWith(requestData);
    });
  });

  describe('validateSvaml', () => {
    it('should make a POST request to validate a SVAML payload', async () => {
      // Given
      const requestData: Voice.v2.ValidateSvamlRequestData = {
        validateSvamlRequestBody: {
          validationType: 'STRICT',
          svaml: sampleSvaml,
        },
      };
      const expectedResponse: Voice.v2.ValidateSvamlResponse = {
        isValid: true,
      };

      // When
      fixture.validate.mockResolvedValue(expectedResponse);
      svamlApi.validate = fixture.validate;
      const response = await svamlApi.validate(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.validate).toHaveBeenCalledWith(requestData);
    });

    it('should return validation errors when the SVAML payload is invalid', async () => {
      // Given
      const requestData: Voice.v2.ValidateSvamlRequestData = {
        validateSvamlRequestBody: {
          svaml: sampleSvaml,
        },
      };
      const expectedResponse: Voice.v2.ValidateSvamlResponse = {
        isValid: false,
        errors: [
          'Invalid dial command. Missing destination.',
        ],
      };

      // When
      fixture.validate.mockResolvedValue(expectedResponse);
      svamlApi.validate = fixture.validate;
      const response = await svamlApi.validate(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.validate).toHaveBeenCalledWith(requestData);
    });
  });

  describe('validateCallSvaml', () => {
    it('should make a POST request to validate the SVAML payload of a call', async () => {
      // Given
      const requestData: Voice.v2.ValidateCallSvamlRequestData = {
        validateCallSvamlRequestBody: {
          validationType: 'STRICT',
          svaml: sampleSvaml,
        },
      };
      const expectedResponse: Voice.v2.ValidateSvamlResponse = {
        isValid: true,
      };

      // When
      fixture.validateCall.mockResolvedValue(expectedResponse);
      svamlApi.validateCall = fixture.validateCall;
      const response = await svamlApi.validateCall(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.validateCall).toHaveBeenCalledWith(requestData);
    });
  });

  describe('validateBatchSvaml', () => {
    it('should make a POST request to validate the SVAML payload of a batch', async () => {
      // Given
      const requestData: Voice.v2.ValidateBatchSvamlRequestData = {
        validateBatchSvamlRequestBody: {
          svaml: {
            commands: [
              {
                command: 'dial',
                to: { type: 'PHONE', phone: { number: '@toNumber' } },
              },
            ],
            parameters: [
              { toNumber: '+15551234567' },
              { toNumber: '+15557654321' },
            ],
            batchOptions: {
              maxCps: 5,
              ttlSeconds: 600,
            },
          },
        },
      };
      const expectedResponse: Voice.v2.ValidateSvamlResponse = {
        isValid: false,
        errors: [
          'Invalid dial command. Missing destination.',
        ],
      };

      // When
      fixture.validateBatch.mockResolvedValue(expectedResponse);
      svamlApi.validateBatch = fixture.validateBatch;
      const response = await svamlApi.validateBatch(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.validateBatch).toHaveBeenCalledWith(requestData);
    });
  });

  describe('validation endpoints', () => {
    it('should send validate and validateCall to the calls endpoint, validateBatch to the batches one', async () => {
      // Given
      jest.spyOn(svamlApi.client, 'prepareOptions')
        .mockImplementation(async (hostname, method) => ({ hostname, method, queryParams: {} }) as never);
      const processCallSpy = jest.spyOn(svamlApi.client, 'processCall')
        .mockResolvedValue({ isValid: true } as never);
      const svaml = { commands: [{ command: 'hangup' as const }] };

      // When
      await svamlApi.validate({ validateSvamlRequestBody: { svaml } });
      await svamlApi.validateCall({ validateCallSvamlRequestBody: { svaml } });
      await svamlApi.validateBatch({
        validateBatchSvamlRequestBody: { svaml: { ...svaml, parameters: [{}] } },
      });

      // Then
      expect(processCallSpy.mock.calls[0][0].url).toBe(
        'https://voice.api.sinch.com/v2/projects/PROJECT_ID/svaml/validate/calls');
      expect(processCallSpy.mock.calls[1][0].url).toBe(
        'https://voice.api.sinch.com/v2/projects/PROJECT_ID/svaml/validate/calls');
      expect(processCallSpy.mock.calls[2][0].url).toBe(
        'https://voice.api.sinch.com/v2/projects/PROJECT_ID/svaml/validate/batches');
      expect(processCallSpy.mock.calls[2][0].operationId).toBe('validateBatchSvaml');
    });
  });
});
