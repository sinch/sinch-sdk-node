export interface ThreadControlEvent {
  /** @see ThreadControlEventItem */
  thread_control_event: ThreadControlEventItem;
}

/**
 * Passes, takes, or releases control of the conversation thread with a contact. Only supported on WhatsApp.
 */
export interface ThreadControlEventItem {
  /** @see ThreadControlAction */
  action: ThreadControlAction;
  /** @see ThreadControlRole */
  target_role?: ThreadControlRole;
  /** Free-form data forwarded as-is to the responder that is notified about the handover. Up to 2000 characters long. */
  metadata?: string;
}

/**
 * The thread control action to perform.
 *  - `THREAD_CONTROL_ACTION_PASS`: Passes control of the thread to the responder with the `target_role`. Your app must own the thread. If `target_role` is not set, WhatsApp uses its default role, which is the escalation responder.
 *  - `THREAD_CONTROL_ACTION_TAKE`: Takes control of the thread from its current owner.
 *  - `THREAD_CONTROL_ACTION_RELEASE`: Releases control of the thread, returning the thread to an idle state.
 */
export type ThreadControlAction =
  'THREAD_CONTROL_ACTION_PASS'
  | 'THREAD_CONTROL_ACTION_TAKE'
  | 'THREAD_CONTROL_ACTION_RELEASE'
  | string;

/**
 * The role of the responder that receives control of the thread. Only valid with `THREAD_CONTROL_ACTION_PASS`.
 *  - `THREAD_CONTROL_ROLE_AI_AGENT`: An AI agent responder, such as Meta's Business Agent.
 *  - `THREAD_CONTROL_ROLE_CTWA`: The responder for Click-to-WhatsApp (CTWA) ads.
 *  - `THREAD_CONTROL_ROLE_CUSTOMER_SERVICE`: A customer service responder.
 *  - `THREAD_CONTROL_ROLE_ESCALATION`: An escalation responder, such as a human agent.
 *  - `THREAD_CONTROL_ROLE_MARKETING`: A marketing responder.
 *  - `THREAD_CONTROL_ROLE_UTILITY`: A utility responder, such as one that sends transactional notifications.
 */
export type ThreadControlRole =
  'THREAD_CONTROL_ROLE_AI_AGENT'
  | 'THREAD_CONTROL_ROLE_CTWA'
  | 'THREAD_CONTROL_ROLE_CUSTOMER_SERVICE'
  | 'THREAD_CONTROL_ROLE_ESCALATION'
  | 'THREAD_CONTROL_ROLE_MARKETING'
  | 'THREAD_CONTROL_ROLE_UTILITY'
  | string;
