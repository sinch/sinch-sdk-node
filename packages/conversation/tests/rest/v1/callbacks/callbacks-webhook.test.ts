import { Conversation, ConversationCallbackWebhooks } from '../../../../src';

describe('Conversation Callback Webhook', () => {

  it('should parse a MESSAGE_OBSERVED event', () => {
    const payload = {
      app_id: '01APPID00000000000000000000',
      accepted_time: '2026-11-19T15:00:00.123Z',
      event_time: '2026-11-19T15:00:00Z',
      project_id: 'PROJECT_ID',
      message_metadata: '',
      correlation_id: '',
      message_observed_notification: {
        message: {
          id: '01MESSAGEID0000000000000000',
          direction: 'TO_CONTACT',
          app_message: {
            text_message: {
              text: 'Hello from the WhatsApp Business App',
            },
          },
          channel_identity: {
            channel: 'WHATSAPP',
            identity: '46732000000',
            app_id: '01APPID00000000000000000000',
          },
          conversation_id: '01CONVERSATIONID000000000000',
          contact_id: '01CONTACTID0000000000000000',
          metadata: '',
          accept_time: '2026-11-19T14:59:59Z',
          sender_id: '12345678901234',
          processing_mode: 'CONVERSATION',
          injected: false,
        },
        origin: 'WHATSAPP_BUSINESS_APP',
      },
    };

    const parsedEvent = ConversationCallbackWebhooks.parseEvent(JSON.stringify(payload));

    const expectedTrigger: Conversation.WebhookTrigger = 'MESSAGE_OBSERVED';
    expect(parsedEvent.trigger).toBe(expectedTrigger);
    const messageObservedEvent = parsedEvent as Conversation.MessageObservedEvent;
    expect(messageObservedEvent.message_observed_notification?.origin).toBe('WHATSAPP_BUSINESS_APP');
    const message: Conversation.MessageObservedEventItem | undefined
      = messageObservedEvent.message_observed_notification?.message;
    expect(message?.direction).toBe('TO_CONTACT');
    expect(message?.app_message).toEqual({ text_message: { text: 'Hello from the WhatsApp Business App' } });
    expect(message?.injected).toBe(false);
  });

  it('should parse a MESSAGE_SUBMIT event', () => {
    const payload = {
      app_id: '01APPID00000000000000000000',
      project_id: 'PROJECT_ID',
      message_submit_notification: {
        message_id: '01MESSAGEID0000000000000000',
      },
    };

    const parsedEvent = ConversationCallbackWebhooks.parseEvent(payload);

    expect(parsedEvent.trigger).toBe('MESSAGE_SUBMIT');
  });

  it('should throw on an unknown event', () => {
    expect(() => ConversationCallbackWebhooks.parseEvent({ unknown_notification: {} }))
      .toThrow('Unknown Conversation event to parse');
  });
});
