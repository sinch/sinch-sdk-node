# Sinch Http Client for Node.js

This package contains the HTTP client used by the Sinch SDK client. It uses 2 third-party dependencies:
 - `node-fetch` to send requests.
 - `form-data` to manage "multipart/form-data" streams.

There are 8 folders in this package:
 - `api`: it defines the interface for an `Api`, an `ApiClient` and for `ApiClientOptions`.
 - `client`: it contains the `fetch` implementation for the `ApiClient`. This implementation renews the OAuth2 access token when it has expired, for the APIs which support this authentication method.
 - `domain`: it contains some Sinch-specific interfaces and enums used at domain level for authentication and region definition.
 - `http`: it contains the low-level HTTP layer (`SinchHttpClient`, request, response and headers types, and the `fetch` transport) used to call any Sinch endpoint, including those not covered by the SDK.
 - `logger`: it contains the `Logger` interface and the helpers used to resolve the logger configured with the `logger` property of the `SinchClientParameters`.
 - `model`: it contains shared model types, such as `WithAdditionalProperties`.
 - `plugins`: calling an API can be seen as a straightforward operation as it's "just" about sending an HTTP request to a server and reading the response. And this is what the `ApiClient` does. However, all APIs don't behave the same and this is why we have introduced the request and response plugins:
   - request plugins will modify the request: for the moment, they are all about adding some headers (for authentication, for tracking the SDK usage).
   - response plugins will modify the response, e.g.: response content is checked and transformed into an exception if the content is empty.
 - `utils`: it contains some utility methods that are used by the API SDKs, such as the methods to validate headers are valid in a callback event request, or a method to convert text to hexadecimal for a UDH header 

## Architecture
![High level architecture](./documentation/High-level-architecture.png)

## Installation

### With NPM

```bash
npm install @sinch/sdk-client
```

### With Yarn

```bash
yarn add @sinch/sdk-client
```

## Usage

### Lazy Initialization and Dependency Injection of ApiFetchClient
Starting from version 1.4.0, the SDK supports lazy initialization and dependency injection of the ApiFetchClient in service classes.

How it works:
- Lazy Initialization:
  The ApiFetchClient is not created until the first API call is made. This reduces startup overhead and only initializes what is needed.
- Dependency Injection:
  The service class (e.g., NumbersService) is responsible for creating and configuring the ApiFetchClient. This client is then injected into the API classes as needed, centralizing configuration and enabling advanced scenarios like custom plugins or test mocks.

Example:
```typescript
const numbersService = new NumbersService({
  projectId: 'YOUR_PROJECT_ID',
  keyId: 'YOUR_KEY_ID',
  keySecret: 'YOUR_KEY_SECRET',
});

// No need to instantiate ApiFetchClient manually

// The client is created and injected automatically on the first API call
const numbers = await numbersService.list({});

// You can update configuration before the first call
numbersService.setHostname('https://custom.api.sinch.com');
numbersService.setCredentials({ projectId: 'NEW_PROJECT_ID' });
```

In this section, we'll see how to implement the `Api` interface and how to use the `ApiFetchClient` to call the API endpoint.

### Api interface

```typescript
export class LazyDomainApiClient {
  private apiFetchClient?: ApiFetchClient;
  constructor(public sharedConfig: SinchClientParameters) {}

  public getApiClient(): ApiFetchClient {
    if (!this.apiFetchClient) {
      // Create the ApiFetchClient only when it's needed
    }
    return this.apiFetchClient;
  }
}

export class ExampleDomainApi implements Api {
  constructor(
    public readonly lazyClient: LazyDomainApiClient,
    public readonly apiName: string,
  ) {}

  public get client(): ApiClient {
    return this.lazyClient.getApiClient();
  }
}


export class MyExampleApi extends ExampleDomainApi {
  
  constructor(lazyApiClient: LazyDomainApiClient) {
    super(lazyApiClient, 'MyExampleApi');
  }

  public async myApiOperation(): Promise<Response> {
    // Define the API endpoint
    const url = `${this.client.apiClientOptions.hostname}/myDomain`;
    // Build the request options: you can use the method 'prepareOptions' from the apiClient 
    // that will apply the request plugins onto the default built options
    const requestOptions: RequestOptions = await this.client.prepareOptions(...);
    // Send the request and apply the response plugins
    return this.client.processCall<Response>({
      url,
      requestOptions,
      apiName: this.apiName,
      operationId: 'myApiOperation',
    });
  }
}
```

### ApiFetchClient instantiation
```typescript
const apiClientOptions: ApiClientOptions = {
  hostname: 'https://my-example-api-server.com',
  requestPlugins: [
    // Add here the plugins that will be executed before the request is sent
  ],
  responsePlugins: [
    // Add here the plugins that will be executed after the response is received and parsed
  ]
}

// Instantiate the API Client
const apiClient = new ApiFetchClient(apiClientOptions);
```

### API class instantiation

```typescript
// The lazy client creates the ApiFetchClient on first use; give it as a parameter to your API
const lazyApiClient = new LazyDomainApiClient({
  projectId: 'PROJECT_ID',
  keyId: 'KEY_ID',
  keySecret: 'KEY_SECRET',
});
const myApi = new MyExampleApi(lazyApiClient);

// The API operations can now be invoked
const myResponse = await myApi.myApiOperation();
```

## Plugins

### Request plugins

| Plugin name          | Description                                                                                                                                                                                                                                                                                                             |
|----------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| additional-headers   | Adds multiple headers to a request.                                                                                                                                                                                                                                                                                     |
| api-token            | Used for the SMS API with `servicePlanId`. It adds an `Authorization` header with the value of the API token as a `Bearer`.                                                                                                                                                                                             |
| basic-authentication | Alternative to the `oauth2` plugin: less secure and to be used for prototyping only. It adds an `Authorization` header to the request to perform a `Basic` authentication.                                                                                                                                              |
| oauth2               | Used by all the APIs that support the `projectId` authentication scheme. If no token is available, it will make a query to the Sinch authentication server to get a new one, valid for 1 hour. Once a token is available, it will add an `Authorization` header to the request with the value of the token as `Bearer`. |
| signing              | Used by the `Verification` and `Voice` (v1) APIs: it adds an `Authorization` header containing the signature of the request.                                                                                                                                                                                                 |
| version              | Add a `user-agent` header containing information such as the SDK version and the Node.js process version.<br>**Added by default to the ApiFetchClient**                                                                                                                                                                 |
| x-timestamp          | Add the current date in ISO format in the `x-timestamp` header (used by the `signing` plugin).                                                                                                                                                                                                                         |

### Response plugins 

| Plugin name | Description                                                                                                                                   |
|-------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| exception   | Check the response content and converts it into an error if empty or if the status is not `ok`.<br>**Added by default to the ApiFetchClient** |

No plugin is needed for dates: the `ApiFetchClient` converts the dates of every response into `Date` objects, adding a UTC timezone when the server omits it.

## Contact
Developer Experience team: [team-developer-experience@sinch.com](mailto:team-developer-experience@sinch.com)
