import { SessionState } from '../session-state';

/**
 * Identifier and current execution state of a call session within a batch.
 */
export interface BatchSessionSummary {
  /** Unique identifier of the call session within the batch. This identifies the session, not an individual call. Use it with `/v2/projects/{projectId}/sessions/{sessionId}` to retrieve full session details. */
  id: string;
  /** @see SessionState */
  state: SessionState;
  /** Plain key-value set of parameters from the batch request `parameters` entry that was used to initiate this call session. */
  parameters?: { [key: string]: string };
}

/**
 * Detailed per-session view of a batch. Contains one entry for each call session in the batch, including the session identifier and its current execution state.
 */
export interface BatchDetails {
  /** Per-session details for the batch. Every session in the batch is returned, including `EXPIRED` sessions, which were never initiated because the batch TTL elapsed or the batch was stopped, and `FAILED` sessions, whose parameter set produced invalid commands. */
  sessions: BatchSessionSummary[];
}
