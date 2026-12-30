# Sinch Provisioning SDK for Node.js

This package contains the Sinch Provisioning SDK for Node.js for use with [Sinch APIs](https://developers.sinch.com/). To use it, you will need a Sinch account. Please [sign up](https://dashboard.sinch.com/signup) or [log in](https://dashboard.sinch.com/login) if you already have one.

## Installation

We recommend to use this SDK as part of the [`@sinch/sdk-core`](../../packages/sdk-core) package in order to make the most out of all the Sinch products.

However, it's still possible to use this SDK standalone if you need to access the Provisioning API only.

### With NPM

```bash
npm install @sinch/provisioning
```

### With Yarn

```bash
yarn add @sinch/provisioning
```

## Usage

### Credentials

The `Provisioning` API uses the Sinch unified authentication with OAuth2. You will need to provide the following credentials:
 - projectId: can be found in the [Account Dashboard](https://dashboard.sinch.com/settings/access-keys)
 - keyId: can be found in your Access key list in the [Account Dashboard](https://dashboard.sinch.com/settings/access-keys)
 - keySecret: can be found **ONLY** when generating a new access key: keep it safe!

### As part of the Sinch SDK

If you are using this SDK as part of the Sinch SDK (`@sinch/sdk-core`) you can access it as the `provisioning` property of the client that you would have instantiated.

```typescript
import {
  ProvisioningService,
  Provisioning,
  SinchClient,
  UnifiedCredentials,
} from '@sinch/sdk-core';

const credentials: UnifiedCredentials = {
  projectId: 'PROJECT_ID',
  keyId: 'KEY_ID',
  keySecret: 'KEY_SECRET',
};

// Access the 'provisioning' service registered on the Sinch Client
const sinch = new SinchClient(credentials);
const provisioningService: ProvisioningService = sinch.provisioning;

// Build the request data
const requestData: Provisioning.CreateWebhookRequestData = {
  webhookCreateRequestBody: {
    target: 'https://yourserver/provisioningEvents',
    secret: 'WEBHOOK_SECRET',
    triggers: ['ALL'],
  },
};

// Use the 'provisioning' service registered on the Sinch client
const response = await provisioningService.webhooks.create(requestData);
```

### Standalone

The SDK can be used standalone if you need to use only the Provisioning APIs.

```typescript
import {
  UnifiedCredentials,
} from '@sinch/sdk-client';
import {
  ProvisioningService,
  Provisioning,
} from '@sinch/provisioning';

const credentials: UnifiedCredentials = {
  projectId: 'PROJECT_ID',
  keyId: 'KEY_ID',
  keySecret: 'KEY_SECRET',
};

// Declare the 'provisioning' service in a standalone way
const provisioningService = new ProvisioningService(credentials);

// Build the request data
const requestData: Provisioning.CreateWebhookRequestData = {
  webhookCreateRequestBody: {
    target: 'https://yourserver/provisioningEvents',
    secret: 'WEBHOOK_SECRET',
    triggers: ['ALL'],
  },
};

// Use the standalone declaration of the 'provisioning' service
const response = await provisioningService.webhooks.create(requestData);
```

## Promises

All the methods that interact with the Sinch APIs use Promises. You can use `await` in an `async` method to wait for the response, or you can resolve them yourself with `then()` / `catch()`.

```typescript
// Method 1: Wait for the Promise to complete (you need to be in an 'async' method)
let webhook: Provisioning.Webhook;
try {
  webhook = await provisioningService.webhooks.create(requestData);
  console.log(`Webhook successfully created with the id '${webhook.id}'`);
} catch (error: any) {
  console.error(`ERROR ${error.statusCode}: Impossible to create the webhook for the target ${requestData.webhookCreateRequestBody.target}`);
}

// Method 2: Resolve the promise
provisioningService.webhooks.create(requestData)
  .then(response => console.log(`Webhook successfully created with the id '${response.id}'`))
  .catch(error => console.error(`ERROR ${error.statusCode}: Impossible to create the webhook for the target ${requestData.webhookCreateRequestBody.target}`));
```

## Contact
Developer Experience team: [team-developer-experience@sinch.com](mailto:team-developer-experience@sinch.com)
