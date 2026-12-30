# Changelog

All notable changes to the **Sinch Node Verification SDK** are documented in this file.

> **Tag legend**
> - `[feature]` — new capability
> - `[fix]` — bug fix
> - `[deprecation notice]` — will be removed in a future release
> - `[dependency]` — third-party library update
> - `[doc]` — documentation only
> - `[test]` — test coverage
> - `[refactor]` — internal restructuring
> - `[releasing]` — release infrastructure
> - `[design]` — API design change
> - `[tech]` — technical improvement

---

## Version 1.11.0 - Unreleased
- **[doc]** README: fix typos and outdated documentation examples

## Version 1.10.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.10.0`
- **[feature]** `verificationStatus.getByIdentity` accepts the `email` method and an `identityType`
- **[feature]** `EmailVerificationStatusResponse` added to the `VerificationStatusResponse` union
- **[feature]** Webhooks: `email` method and identity type, `EmailRequestEventResponse` model
- **[feature]** `ReasonEnum` adds the three Email failure reasons, `Identity.type` accepts `email`
- **[feature]** `StartFlashCallVerificationResponse.flashCall` exposes the Android Incoming Call Retriever range fields

## Version 1.9.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.9.0`
- **[doc]** Replace the community.sinch.com links in the code documentation with their support.sinch.com equivalents

## Version 1.8.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.8.0`

## Version 1.7.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.7.0`

## Version 1.6.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.6.0` — transport-level settings

## Version 1.5.0
- **[design]** Breaking: No longer re-exports `@sinch/sdk-client`. Import SDK client types and helpers from `@sinch/sdk-client` or `@sinch/sdk-core` instead.
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.5.0` — configurable SDK logging

## Version 1.4.3
- **[fix]** Update dependency `@sinch/sdk-client` to `1.4.3` - OAuth2 429 backoff with full-jitter retry

## Version 1.4.2
- **[fix]** Update dependency `@sinch/sdk-client` to `1.4.1` - Harness OAuth2 token refresh

## Version 1.4.1
- **[fix]** Make the lazyClient public in the VerificationService to be able to override it with a custom one.

## Version 1.4.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.4.0`.
- **[tech]** Lazy load a single `ApiFetchClient` instance in the `VerificationService`.
- **[feature]** Support WhatsApp verification

## Version 1.3.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.3.0`.
- **[feature]** Support string input when parsing webhook events
- **[feature]** Support `VerificationSmsDeliveredEvent` as callback event

## Version 1.2.1
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.2.1`
- **[fix]** Fix refresh token issue

## Version 1.2.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.2.0`.
- **[feature]** Support the `locale` parameter in the `SmsOptions` interface.
- **[deprecation notice]** In the interface `VerificationStatusByIdentityRequestData`, the property `method` supports ‘flashcall’ on top of ‘flashCall’.
- **[deprecation notice]** All the references to "callout" and "seamless" will be replaced by "phoneCall" and "data" respectively.
  - In the interface `VerificationStatusByIdentityRequestData`, the property `method` supports ‘phonecall’ on top of ‘callout’.
  - API methods:
  
| Deprecated                                | New                                         |
|-------------------------------------------|---------------------------------------------|
| `verifications.startCallout()`            | `verifications.startPhoneCall()`            |
| `verifications.reportCalloutById()`       | `verifications.reportPhoneCallById()`       |
| `verifications.reportCalloutByIdentity()` | `verifications.reportPhoneCallByIdentity()` |
- 
  - Helpers:

| Deprecated                                                 | New                                               |
|------------------------------------------------------------|---------------------------------------------------|
| `startVerificationHelper.buildCalloutRequest()`            | `startVerificationHelper.buildPhoneCallRequest()` |
| `startVerificationHelper.buildSeamlessRequest()`           | `startVerificationHelper.buildDataRequest()`      |
| `reportVerificationByIdHelper.buildCalloutRequest()`       | `startVerificationHelper.buildPhoneCallRequest()` |
| `reportVerificationByIdentityHelper.buildCalloutRequest()` | `startVerificationHelper.buildPhoneCallRequest()` |
-
  - Interfaces

| Deprecated                                                                                                                                                                       | New                                                                                                                                                                                    |
|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| <pre><code>StartCalloutVerificationRequestData {<br/>&nbsp;&nbsp;startVerificationWithCalloutRequestBody: StartVerificationWithCallout;<br/>}</code></pre>                       | <pre><code>StartPhoneCallVerificationRequestData {<br/>&nbsp;&nbsp;startVerificationWithPhoneCallRequestBody: StartVerificationWithPhoneCall;<br/>}</code></pre>                       |
| <pre><code>StartSeamlessVerificationRequestData {<br/>&nbsp;&nbsp;startSeamlessVerificationRequestBody: StartSeamlessVerification;<br/>}</code></pre>                            | <pre><code>StartDataVerificationRequestData {<br/>&nbsp;&nbsp;startDataVerificationRequestBody: StartDataVerification;<br/>}</code></pre>                                              |
| <pre><code>ReportCalloutVerificationByIdRequestData {<br/>&nbsp;&nbsp;reportCalloutVerificationByIdentityRequestBody: CalloutVerificationReportRequest;<br/>}</code></pre>       | <pre><code>ReportPhoneCallVerificationByIdRequestData {<br/>&nbsp;&nbsp;reportPhoneCallVerificationByIdRequestBody: PhoneCallVerificationReportRequest;<br/>}</code></pre>             |
| <pre><code>ReportCalloutVerificationByIdentityRequestData {<br/>&nbsp;&nbsp;reportCalloutVerificationByIdentityRequestBody: CalloutVerificationReportRequest;<br/>}</code></pre> | <pre><code>ReportPhoneCallVerificationByIdentityRequestData {<br/>&nbsp;&nbsp;reportPhoneCallVerificationByIdentityRequestBody: PhoneCallVerificationReportRequest;<br/>}</code></pre> |
| <pre><code>StartVerificationWithCallout {<br/>&nbsp;&nbsp;calloutOptions: CalloutOptions;<br/>}</code></pre>                                                                     | <pre><code>StartVerificationWithPhoneCall {<br/>&nbsp;&nbsp;phoneCallOptions: PhoneCallOptions;<br/>}</code></pre>                                                                     |
| `StartSeamlessVerification`                                                                                                                                                      | `StartDataVerification`                                                                                                                                                                | 
| `CalloutOptions`                                                                                                                                                                 | `PhoneCallOptions`                                                                                                                                                                     |
| `CalloutOptionsSpeech`                                                                                                                                                           | `PhoneCallOptionsSpeech`                                                                                                                                                               |
| `CalloutVerificationStatusResponse`                                                                                                                                              | `PhoneCallVerificationStatusResponse`                                                                                                                                                  |
| `CalloutVerificationReportResponse`                                                                                                                                              | `PhoneCallVerificationReportResponse`                                                                                                                                                  |
| `StartCalloutVerificationResponse`                                                                                                                                               | `StartPhoneCallVerificationResponse`                                                                                                                                                   |
| `CalloutRequestEventResponse`                                                                                                                                                    | `PhoneCallRequestEventResponse`                                                                                                                                                        |
| `CalloutProperties`                                                                                                                                                              | `PhoneCallProperties`                                                                                                                                                                  |
| `CalloutContent`                                                                                                                                                                 | `PhoneCallContent`                                                                                                                                                                     |
- **[deprecation notice]** The interfaces containing `SMS` in uppercase will be replaced with the same name but with `Sms` in PascaleCase:

| Deprecated                    | New                           |
|-------------------------------|-------------------------------|
| VerificationPriceSMS          | VerificationPriceSms          |
| SMSRequestEventResponse       | SmsRequestEventResponse       |
| SMSVerificationStatusResponse | SmsVerificationStatusResponse |
| SMSVerificationReportResponse | SmsVerificationReportResponse |

- **[deprecation notice]** The type `VerificationCallback` becomes `VerificationCallbackEvent` and is accessible on the `Verification` namespace.

| Deprecated                                                                                                                  | New                                                                                                                                           |
|-----------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| <pre><code>handleEvent(event: VerificationCallback, res: Response) {<br/>&nbsp;&nbsp;console.log(event);<br/>}</code></pre> | <pre><code>handleEvent(event: Verification.VerificationCallbackEvent, res: Response) {<br/>&nbsp;&nbsp;console.log(event);<br/>}</code></pre> |

- **[deprecation notice]** The type `TypeEnum` should be replaced with the type `IdentityType`.
- **[deprecation notice]** The type `FlashCallContent` should be replaced with the type `FlashCallProperties`.
- **[deprecation notice]** The type `SmsContent` should be replaced with the type `SmsProperties`.
- **[test]** Add Cucumber steps implementation.

## Version 1.1.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.1.0`

## Version 1.0.0
- **[dependency]** Update dependency `@sinch/sdk-client` to `1.0.0`
- **[feature]** Update SDK from the latest specification
  - Add `smsOptions` and `calloutOptions` to the respective Start Verification operations
  - Update response interfaces for Report Verification operations

## Version 0.0.5
- **[dependency]** Update dependency `@sinch/sdk-client` to `0.0.5`
- **[tech]** **[design]** Breaking: Export all model interfaces under the namespace `Verification`
- **[feature]** Support hostname override
- **[feature]** Support request and response plugins override

## Version 0.0.4
- **[dependency]** Update dependency `@sinch/sdk-client` to `0.0.4`

## Version 0.0.3
- **[dependency]** Update dependency `@sinch/sdk-client` to `0.0.3`

## Version 0.0.2
- **[dependency]** Update dependency `@sinch/sdk-client` to `0.0.2`

**Breaking changes**
 - Removal of the method `verifications.start()`, replaced by the methods:
   - `startSms(data: StartSmsVerificationRequestData): Promise<StartSmsVerificationResponse>)`
   - `startFlashCall(data: StartFlashCallVerificationRequestData): Promise<StartFlashCallVerificationResponse>)`
   - `startCallout(data: StartCalloutVerificationRequestData): Promise<StartCalloutVerificationResponse>)`
   - `startSeamless(data: StartSeamlessVerificationRequestData): Promise<StartSeamlessVerificationResponse>)`
 - Removal of the method `verifications.reportById()` replaced by the methods:
   - `reportSmsById(data: ReportSmsVerificationByIdRequestData): Promise<SMSVerificationReportResponse>`
   - `reportFlashCallById(data: ReportFlashCallVerificationByIdRequestData): Promise<FlashCallVerificationReportResponse>`
   - `reportCalloutById(data: ReportCalloutVerificationByIdRequestData): Promise<CalloutVerificationReportResponse>`
 - Removal of the method `verifications.reportByIdentity()` replaced by the methods:
    - `reportSmsByIdentity(data: ReportSmsVerificationByIdentityRequestData): Promise<SMSVerificationReportResponse>`
    - `reportFlashCallByIdentity(data: ReportFlashCallVerificationByIdentityRequestData): Promise<FlashCallVerificationReportResponse>`
    - `reportCalloutByIdentity(data: ReportCalloutVerificationByIdentityRequestData): Promise<CalloutVerificationReportResponse>`
 - Callbacks management: implementation of the `CallbackProcessor` interface
   - Rename `parseVerificationEventNotification` into `parseEvent`
   - Move the header validation to the domain with the method `validateAuthenticationHeader`

## Version 0.0.1
 - **[dependency]** Update dependency `@sinch/sdk-client` to `0.0.1`
 - **[feature]** Add the method `parseVerificationEventNotification` to call when receiving a callback event to transform it into the correct type

# Version 0.0.0
- Initial version. Support for:
  - start verification
  - report verification
  - get verification status
