import { ComposingEvent } from '../composing-event';
import { ComposingEndEvent } from '../composing-end-event';
import { ReadMessageEvent } from '../read-message-event';
import { CommentReplyEvent } from '../comment-reply-event';
import { AgentJoinedEvent } from '../agent-joined-event';
import { AgentLeftEvent } from '../agent-left-event';
import { GenericEvent } from '../generic-event';
import { ThreadControlEvent } from '../thread-control-event';

/**
 * Event originating from an app
 */
export type AppEvent =
  AppComposingEvent
  | AppComposingEndEvent
  | AppReadMessageEvent
  | AppCommentReplyEvent
  | AppAgentJoinedEvent
  | AppAgentLeftEvent
  | AppGenericEvent
  | AppThreadControlEvent;

interface AppComposingEvent extends ComposingEvent {
  // Exclude other event types
  composing_end_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppComposingEndEvent extends ComposingEndEvent {
  // Exclude other event types
  composing_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppReadMessageEvent extends ReadMessageEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppCommentReplyEvent extends CommentReplyEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  read_message_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppAgentJoinedEvent extends AgentJoinedEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_left_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppAgentLeftEvent extends AgentLeftEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  generic_event?: never;
  thread_control_event?: never;
}

interface AppGenericEvent extends GenericEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  thread_control_event?: never;
}

interface AppThreadControlEvent extends ThreadControlEvent {
  // Exclude other event types
  composing_event?: never;
  composing_end_event?: never;
  read_message_event?: never;
  comment_reply_event?: never;
  agent_joined_event?: never;
  agent_left_event?: never;
  generic_event?: never;
}
