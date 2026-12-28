<!-- DRAFT for github.com/sinch/sinch-sdk-node (main @ b31839c0). Proposed path: /AGENTS.md. Not written to the repo. -->
# AGENTS.md: Sinch Node.js SDK

Instructions for AI coding agents that use or change this SDK. For the Sinch documentation map, read https://developers.sinch.com/llms.txt. For rules that apply to every Sinch API, read https://developers.sinch.com/AGENTS.md.

## What this SDK covers

`@sinch/sdk-core` (npm) is the Node.js client for the Sinch REST APIs. It bundles one package per API: Conversation API, Provisioning API, Voice API v2 and v1, Numbers API, Verification API, Number Lookup API and Fax API.

- The SMS API has reached end of sale. Use the Conversation API for SMS in new work.
- Elastic SIP Trunking support is deprecated and will be removed in version 2 of the SDK.
- For new voice builds, use Voice API v2.

## Install and create a client

```bash
npm install @sinch/sdk-core
```

```typescript
import { SinchClient } from '@sinch/sdk-core';

const sinch = new SinchClient({
  projectId: process.env.SINCH_PROJECT_ID,
  keyId: process.env.SINCH_KEY_ID,
  keySecret: process.env.SINCH_KEY_SECRET,
  conversationRegion: 'us', // required for the Conversation API
});
```

Never hard-code, print or log `keySecret`. Verification and Voice use application credentials (see the README).

## Lists and pagination

Paginated list methods return an `ApiListPromise<T>`:

- `await sinch.numbers.list(params)` gives **one page**.
- `for await (const item of sinch.numbers.list(params))` goes through **every item** and fetches the next pages automatically. Use this form when you need everything.

```typescript
for await (const number of sinch.numbers.list({ regionCode: 'US', type: 'LOCAL' })) {
  console.log(number.phoneNumber);
}
```

Methods for endpoints the API doesn't paginate (for example Conversation `app.list`, `webhooks.list`, templates, Numbers `availableRegions.list`) return a plain `Promise` with the full response.

## Enum-like parameters

Enum-like types such as `NumberTypeEnum` (`'MOBILE' | 'LOCAL' | 'TOLL_FREE'`) and `SearchPatternEnum` (`'START' | 'CONTAINS' | 'END'`) also accept any string, so that new API values keep working. Use the listed values.

## Errors, rate limits and retries

- Failed calls throw errors from `@sinch/sdk-client` (`ApiHttpError`, `RequestFailedError`, `ResponseJSONParseError`, `EmptyResponseError`).
- On HTTP 429, wait and retry with exponential backoff. If the response has a `Retry-After` header, wait at least that long.
- Don't retry other 4xx errors unchanged.

## Rules

- Ask the user before any call that sends a message, places a call, rents or releases a number, or may cost money.
- Start with a read-only call (for example listing active numbers) to check the credentials.

## Working on this repo

- This is a Lerna monorepo. The packages are in `packages/` (one per API, plus `sdk-client` and `sdk-core`), examples in `examples/`.
- Don't change public method signatures or return types without a major version.
