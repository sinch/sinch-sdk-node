import { CallLogEntryBase } from '../call-log-entry-base';

/** A call that was added to a bridge. */
export interface CallLogEntryCallAddedToBridgePayload {
  /** The name of the bridge the call was added to. */
  bridgeName: string;
}

/**
 * Call added to a bridge.
 *
 * Log level: `INFO`. Default message: "Call added to bridge".
 */
export interface CallLogEntryCallAddedToBridge extends CallLogEntryBase {
  code: 'CALL_ADDED_TO_BRIDGE';
  logLevel: 'INFO';
  payload: CallLogEntryCallAddedToBridgePayload;
}
