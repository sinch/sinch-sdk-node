# Sinch server SDK for Node.js

This package contains the Sinch Client SDK for Node.js. To use it, you will need a Sinch account. Please [sign up](https://dashboard.sinch.com/signup) or [log in](https://dashboard.sinch.com/login) if you already have one.

## Installation

### With NPM

```bash
npm install @sinch/sdk-core
```

### With Yarn

```bash
yarn add @sinch/sdk-core
```

## Usage

The `@sinch/sdk-core` package contains the entry point for an SDK user: the `SinchClient` class. It will use the information given in parameters to initialize the right plugins for the right APIs.

As there are different authentication schemes, the initialization method will depend on which one is used by the API.

### OAuth2 Authentication

```typescript
import { SinchClient } from '@sinch/sdk-core';

(async () => {
  // The credentials can be found on the Account dashboard: https://dashboard.sinch.com/settings/access-keys
  const sinch: Pick<SinchClient, 'conversation' | 'elasticSipTrunking' | 'fax' | 'numbers' | 'sms'> = new SinchClient({
    projectId: 'my-project-id',
    keyId: 'my-key-id',
    keySecret: 'my-key-secret',
  });
  const numbersService = sinch.numbers;
  
  const response = await numbersService.availableRegions.list({
    types: ['LOCAL'],
  });
})();
```
The initialization method above will work for the APIs that support the authentication with OAuth2: Conversation, Fax, Numbers, Number Lookup, Provisioning, Elastic SIP Trunking (deprecated), Voice API v2 and SMS (US and EU regions only).

### API Token authentication

If you want to use the SMS API on the other regions (or US and EU too, it will work), you'll need other credentials in order to give to the Client the `servicePlanId` and the associated `apiToken`. 

```typescript
import { SinchClient } from '@sinch/sdk-core';

(async () => {
  // The credentials can be found on the Service APIs dashboard: https://dashboard.sinch.com/sms/api/services
  const sinch: Pick<SinchClient, 'sms'> = new SinchClient({
    servicePlanId: 'my-service-plan-id',
    apiToken: 'my-api-token',
    smsRegion: 'my-region', // Can be 'us', 'eu', 'br', 'au', 'ca'. Defaults to 'us' with a deprecation warning: it will be mandatory in version 2
  });
  const smsService = sinch.sms;
  
  const response = await smsService.batches.get({
    batch_id: '01HF28S9AABBBCCCCY92BJB569',
  });
})();
```

### Signed application authentication

Both the `Verification` API and the `Voice` API v1 use this authentication method: the request is encoded using the `Application Secret` and identified with the `Application Key`.

```typescript
import { SinchClient } from '@sinch/sdk-core';

(async () => {
  // The credentials can be found on the Verification or Voice dashboard: 
  // https://dashboard.sinch.com/verification/apps or 
  // https://dashboard.sinch.com/voice/apps
  const sinch: Pick<SinchClient, 'verification' | 'voice'> = new SinchClient({
    applicationKey: 'my-application-key',
    applicationSecret: 'my-application-secret',
  });
  const verificationService = sinch.verification;
  
  const response = await verificationService.verificationStatus.getById({
    id: '018bfc3e-1234-5678-1234-ebdb3fd6d30f',
  });
})();
```

## Importing classes and interfaces from other API packages

For convenience, importing `@sinch/sdk-core` is sufficient to access all the APIs' classes and interfaces. In case you need to use a single API, they are also packaged as single NPM packages:
 - SMS: [`@sinch/sms`](https://www.npmjs.com/package/@sinch/sms)
 - Conversation: [`@sinch/conversation`](https://www.npmjs.com/package/@sinch/conversation)
 - Elastic SIP Trunking (deprecated; removed in version 2): [`@sinch/elastic-sip-trunking`](https://www.npmjs.com/package/@sinch/elastic-sip-trunking)
 - Fax: [`@sinch/fax`](https://www.npmjs.com/package/@sinch/fax)
 - Numbers: [`@sinch/numbers`](https://www.npmjs.com/package/@sinch/numbers)
 - Number Lookup: [`@sinch/number-lookup`](https://www.npmjs.com/package/@sinch/number-lookup)
 - Provisioning: [`@sinch/provisioning`](https://www.npmjs.com/package/@sinch/provisioning)
 - Verification: [`@sinch/verification`](https://www.npmjs.com/package/@sinch/verification)
 - Voice: [`@sinch/voice`](https://www.npmjs.com/package/@sinch/voice)

All the interfaces are exported with an alias, equal to the API name: 
 - `Sms` for the SMS API
 - `Conversation` for the Conversation API
 - `ElasticSipTrunking` for the Elastic SIP Trunking API (deprecated; removed in version 2)
 - `Fax` for the Fax API
 - `Numbers` for the Numbers API
 - `NumberLookup` for the Number Lookup API
 - `Provisioning` for the Provisioning API
 - `Verification` for the Verification API
 - `Voice` for the Voice API

Here is an example about using the TypeScript types to send a fax:

```typescript
import { 
  Fax,          // "Fax" is the alias under which are exported all the interfaces
  FaxService,   // This is a class so it is exported as is
  SinchClient,
} from '@sinch/sdk-core';

(async () => {
  const sinch = new SinchClient({
    projectId: 'my-project-id',
    keyId: 'my-key-id',
    keySecret: 'my-key-secret',
  });
  
  const faxService: FaxService = sinch.fax;
  
  const requestData: Fax.SendFaxRequestData = {
    sendFaxRequestBody: {
      to: 'a valid destination number',
      from: 'a valid origin number',
      contentUrl: 'https://developers.sinch.com/fax/fax.pdf',
    },
  };
  
  const response: Fax.Fax[] = await faxService.faxes.send(requestData);
})();
```

## Importing classes for CommonJS

Until now, all the examples in this documentation are showcasing ES modules but there may be some cases when the SDK user will want to use CommonJS instead.

Here is an example to do the same as above with CommonJS (using `require`):
```javascript
const { SinchClient } = require('@sinch/sdk-core');

(async () => {
  const sinch = new SinchClient({
    projectId: 'YOUR_project_id',
    keyId: 'YOUR_access_key',
    keySecret: 'YOUR_access_secret',
  });
  
  const faxService = sinch.fax;
  
  const requestData = {
    sendFaxRequestBody: {
      to: 'a valid destination number',
      from: 'a valid origin number',
      contentUrl: 'https://developers.sinch.com/fax/fax.pdf',
    },
  };
  
  const response = await faxService.faxes.send(requestData);
})();
```

## SinchClient parameters override

### Hostname and region override

For various reasons (development phase, testing, network restrictions, ...), one may need to update the default API endpoint, pointing to production.
Each API exposes dedicated parameters to override the default hostname and region:

| API Name              | Parameter                          | Region             |
|-----------------------|------------------------------------|--------------------|
| Authentication        | authHostname                       | N/A                |
| SMS                   | smsHostname                        | smsRegion          |
| Conversation          | conversationHostname               | conversationRegion |
|                       | conversationTemplatesHostname      | conversationRegion |
| Elastic SIP Trunking (deprecated) | elasticSipTrunkingHostname | N/A                |
| Fax                   | faxHostname                        | N/A                |
| Voice                 | voiceHostname                      | voiceRegion        |
|                       | voiceApplicationManagementHostname | N/A                |
|                       | voiceV2Hostname                    | N/A                |
| Numbers               | numbersHostname                    | N/A                |
| Number Lookup         | numberLookupHostname               | N/A                |
| Provisioning          | provisioningHostname               | N/A                |
| Verification          | verificationHostname               | N/A                |

> Note: the Fax API is global. The `faxRegion` parameter and the `FaxRegion` enum are deprecated and no longer used.

And here is the list of supported regions per regionalized API:

| Api Name     | Supported regions                                             |
|--------------|---------------------------------------------------------------|
| SMS          | SmsRegion.UNITED_STATES                                       |
|              | SmsRegion.EUROPE                                              |
|              | SmsRegion.BRAZIL (not available for OAuth2 authentication)    |
|              | SmsRegion.CANADA (not available for OAuth2 authentication)    |
|              | SmsRegion.AUSTRALIA (not available for OAuth2 authentication) |
| Conversation | ConversationRegion.UNITED_STATES                              |
|              | ConversationRegion.EUROPE                                     |
|              | ConversationRegion.BRAZIL                                     |
| Voice        | VoiceRegion.DEFAULT                                           |
|              | VoiceRegion.UNITED_STATES                                     |
|              | VoiceRegion.EUROPE                                            |
|              | VoiceRegion.SOUTH_AMERICA                                     |
|              | VoiceRegion.SOUTHEAST_ASIA_1                                  |
|              | VoiceRegion.SOUTHEAST_ASIA_2                                  |

**Use case #1:** overriding the region in production

```typescript
import { SinchClientParameters, ConversationRegion } from '@sinch/sdk-core';

const conversationClientParametersEurope: SinchClientParameters = {
  projectId: 'my-project-id',
  keyId: 'my-key-id',
  keySecret: 'my-key-secret',
  conversationRegion: ConversationRegion.EUROPE,
};
```
**Use case #2:** overriding the hostname
```typescript
import { SinchClientParameters } from '@sinch/sdk-core';

const conversationClientParametersForTest: SinchClientParameters = {
  projectId: 'my-project-id',
  keyId: 'my-key-id',
  keySecret: 'my-key-secret',
  authHostname: 'http://my-test-server:3000',
  conversationHostname: 'http://my-test-server:3001',
  conversationTemplatesHostname: 'http://my-test-server:3002',
};
```
**Note**: when overriding the hostname, the `region` parameter becomes obsolete and is not taken into account when sending the request.

**Note**: The region parameter is permissive: instead of the pre-defined list, you can also set any `string`. This covers the case where a new region is added (in production or in preview) and the SDK is not yet ready to support it or the SDK user doesn't want to update its SDK version to benefit from it.
```typescript
import { SinchClientParameters } from '@sinch/sdk-core';

const conversationClientParametersNewRegion: SinchClientParameters = {
    projectId: 'my-project-id',
    keyId: 'my-key-id',
    keySecret: 'my-key-secret',
    conversationRegion: 'bzh',
};
```

On top of that, once you have instantiated an API service, it is possible to override the hostname and the region (in case the API endpoint is regionalized). The services expose the following methods:
 - `setHostname()`
 - `setRegion()`

All the API domains of a service share a single API client, so these methods apply to the whole service. They are also exposed on each API domain (for example `numbersService.activeNumber.setHostname()`), but calling them there updates every API domain that shares the client, not only the one you called it on. In the Voice service, the `applications` API is the only one with its own client, as it is not regionalized: use `voiceService.setApplicationsManagementHostname()` to override its hostname.

**Use case #1:** overriding the hostname of a service

```typescript
import { SinchClient } from '@sinch/sdk-core';

const sinch: SinchClient = new SinchClient({
  projectId: 'my-project-id',
  keyId: 'my-key-id',
  keySecret: 'my-key-secret',
});
const numbersService = sinch.numbers;
numbersService.setHostname('https://my.new.server');
// Result:
// numbers.availableRegions -> https://my.new.server
// numbers.availableNumber  -> https://my.new.server
// numbers.activeNumber     -> https://my.new.server
// numbers.callbacks        -> https://my.new.server
```

**Use case #2:** overriding the production region of a service

```typescript
import { SinchClient, VoiceRegion } from '@sinch/sdk-core';

const sinch: SinchClient = new SinchClient({
  applicationKey: 'my-application-key',
  applicationSecret: 'my-application-secret',
});
const voiceService = sinch.voice;
voiceService.setRegion(VoiceRegion.SOUTHEAST_ASIA_2);
// Result:
// voice.applications -> https://callingapi.sinch.com (This one is not regionalized!)
// voice.conferences  -> https://calling-apse2.api.sinch.com
// voice.calls        -> https://calling-apse2.api.sinch.com
// voice.callouts     -> https://calling-apse2.api.sinch.com
```

### Request and response plugins addition

When instantiating a service, it creates an ApiClient behind the scenes (find more in the [@sinch/sdk-client](../sdk-client/README.md) package) which contains some default plugins:
 - request plugins: `VersionRequest` which will add a `user-agent` with the used version of the SDK and Node.js running the program
 - response plugins:
   - `ExceptionResponse` which will catch all invalid responses from the server and format them in a common way to handle exceptions

The dates returned by the server are converted into `Date` objects when the response is parsed, adding a UTC timezone when the server omits it.

On top of that, the Service will add its own plugins:
 - for OAuth2 authentication: `Oauth2TokenRequest`
 - for API Token authentication: `ApiTokenRequest`
 - for Application Signed authentication: `XTimestampRequest` and `SigningRequest`

And on top of these plugins, it is possible to add even more of them (existing ones or custom ones) with the following properties of the `SinchClientParameters`:
 - `requestPlugins`
 - `responsePlugins`

```typescript
import { SinchClient, AdditionalHeadersRequest, buildHeader } from '@sinch/sdk-core';

const sinch: SinchClient = new SinchClient({
  projectId: 'my-project-id',
  keyId: 'my-key-id',
  keySecret: 'my-key-secret',
  requestPlugins: [
    new AdditionalHeadersRequest({
      headers: buildHeader('customHeader', 'customHeaderValue'),
    }),
  ],
});
// => All the requests using services registered on this SinchClient will send an extra-header
```

## Low-level HTTP client

`sinch.http` sends raw requests to any Sinch endpoint (including those not covered by the SDK) while the SDK handles the authentication (OAuth2 first, else the SMS API token or the application signing), the rate-limit retries, the timeout and the `User-Agent` header:

```typescript
const response = await sinch.http.get(
  `https://numbers.api.sinch.com/v1/projects/${projectId}/activeNumbers`,
  { queryParams: '?regionCode=US&pageSize=5', headers: { accept: 'application/json' } },
);
const activeNumbers = await response.content.asJson();
```

URL, query string and body are sent untouched. See the [main README](../../README.md#low-level-http-client) for the full description and its limitations.

## Examples
You can find an example of each request in the [../../examples/simple-examples](../../examples/simple-examples) folder.

## Contact
Developer Experience team: [team-developer-experience@sinch.com](mailto:team-developer-experience@sinch.com)

## Supported APIs

Here is the list of the Sinch APIs and their level of support by the Node.js SDK:

| API Category           | API Name                                | Status |
|------------------------|-----------------------------------------|:------:|
| Messaging              | Conversation API                        |   ✅    |
|                        | SMS API                                 |   ✅    |
|                        | Provisioning API                        |   ✅    |
| Voice and Video        | Voice API v2                            |   ✅    |
|                        | Voice API v1                            |   ✅    |
|                        | Elastic SIP Trunking API `(deprecated)` |   ✅    |
| Numbers & Connectivity | Numbers API                             |   ✅    |
| Verification           | Verification API                        |   ✅    |
|                        | Number Lookup API                       |   ✅    |
| Fax                    | Fax API                                 |   ✅    |

> Note: `(deprecated)` means the API will be removed in version 2 of the SDK. Elastic SIP Trunking remains available on 1.x.
