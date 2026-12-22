import { CallLogEntryBase } from '../call-log-entry-base';

/** A patch API request received for the call. Exactly one of `callName` or `callId` identifies the target. */
export interface CallLogEntryPatchApiRequestPayload {
  /** The name of the call leg the request applies to. Absent when the request targets a call by identifier. */
  callName?: string;
  /** The identifier of the call the request applies to. Absent when the request targets a call by name. */
  callId?: string;
  /** The body of the patch API request. */
  body: string;
}

/**
 * Patch (update call) API request received.
 *
 * Log level: `INFO`. Default message: "Patch API request".
 */
export interface CallLogEntryPatchApiRequest extends CallLogEntryBase {
  code: 'PATCH_API_REQUEST';
  logLevel: 'INFO';
  payload: CallLogEntryPatchApiRequestPayload;
}
