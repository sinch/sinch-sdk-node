import { ConversationCallbackWebhooks } from '../../../../src';

describe('Conversation Callback Webhook', () => {

  it('should keep channel_metadata on a parsed event', () => {
    const payload = {
      app_id: '01APPID00000000000000000000',
      project_id: 'PROJECT_ID',
      channel_metadata: {
        source: 'whatsapp',
      },
      message_submit_notification: {
        message_id: '01MESSAGEID0000000000000000',
      },
    };

    const parsedEvent = ConversationCallbackWebhooks.parseEvent(payload);

    expect(parsedEvent.trigger).toBe('MESSAGE_SUBMIT');
    expect(parsedEvent.channel_metadata).toEqual({ source: 'whatsapp' });
  });

  it('should leave channel_metadata unset when the callback omits it', () => {
    const parsedEvent = ConversationCallbackWebhooks.parseEvent({
      app_id: '01APPID00000000000000000000',
      project_id: 'PROJECT_ID',
      message_submit_notification: {
        message_id: '01MESSAGEID0000000000000000',
      },
    });

    expect(parsedEvent.channel_metadata).toBeUndefined();
  });
});
