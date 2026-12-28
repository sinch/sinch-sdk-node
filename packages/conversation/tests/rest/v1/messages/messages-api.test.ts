import { SinchClientParameters, resolveClientParameters }from '@sinch/sdk-client';
import {
  MessagesApi,
  MessagesApiFixture,
  Conversation,
  LazyConversationApiClient,
} from '../../../../src';
import { recipientChannelIdentities, recipientContactId } from '../mocks';
import {
  cardMessageItem,
  carouselMessageItem,
  choiceMessageItem,
  productCarouselMessageItem,
  contactInfoMessageItem,
  listMessageItem,
  locationMessageItem,
  mediaMessageItem,
  templateMessageItem,
  textMessageItem,
} from '../../../messages-mocks';

describe('MessagesApi', () => {
  let messagesApi: MessagesApi;
  let fixture: MessagesApiFixture;
  let credentials: SinchClientParameters;

  beforeEach(() => {
    fixture = new MessagesApiFixture();
    credentials = {
      projectId: 'PROJECT_ID',
      keyId: 'KEY_ID',
      keySecret: 'KEY_SECRET',
    };
    const lazyClient = new LazyConversationApiClient(resolveClientParameters(credentials));
    messagesApi = new MessagesApi(lazyClient);
  });


  describe ('deleteMessage', () => {
    it('should make a DELETE request to delete a specific message by its ID', async () => {
      // Given
      const requestData: Conversation.DeleteMessageRequestData = {
        message_id: 'message_id',
      };
      const expectedResponse: any = {};

      // When
      fixture.delete.mockResolvedValue(expectedResponse);
      messagesApi.delete = fixture.delete;
      const response = await messagesApi.delete(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.delete).toHaveBeenCalledWith(requestData);
    });
  });

  describe ('getMessage', () => {

    it('should make a GET request to retrieve a specific app message [Flows] by its ID', async () => {
      // Given
      const requestData: Conversation.GetMessageRequestData = {
        message_id: 'message_id',
      };
      const expectedResponse: Conversation.ConversationMessage = {
        id: 'id',
        direction: 'TO_CONTACT',
        accept_time: new Date('2019-08-24T14:15:22Z'),
        app_message: {
          card_message: {
            choices: [],
            description: 'description',
            height: 'UNSPECIFIED_HEIGHT',
            media_message: {
              url: 'url',
            },
            title: 'title',
          },
          explicit_channel_message: {
            INSTAGRAM: '{ "transcoded_message": "value"}',
          },
          channel_specific_message: {
            WHATSAPP: {
              message_type: 'FLOWS',
              message: {
                header: {
                  type: 'text',
                  text: 'text for the header',
                },
                body: {
                  text: 'text for the body',
                },
                footer: {
                  text: 'text for the footer',
                },
                flow_id: 'flow_id',
                flow_cta: 'click here',
                flow_token: 'flow_token',
                flow_mode: 'published',
                flow_action: 'navigate',
                flow_action_payload: {
                  screen: 'screen',
                  data: {},
                },
              },
            },
          },
        },
        channel_identity: {
          app_id: 'app_id',
          channel: 'WHATSAPP',
          identity: 'identity',
        },
        contact_id: 'contact_id',
        conversation_id: 'conversation_id',
        metadata: 'metadata',
        injected: true,
      };

      // When
      fixture.get.mockResolvedValue(expectedResponse);
      messagesApi.get = fixture.get;
      const response = await messagesApi.get(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.get).toHaveBeenCalledWith(requestData);
    });

    it('should make a GET request to retrieve a specific app message [Order Details] by its ID', async () => {
      // Given
      const requestData: Conversation.GetMessageRequestData = {
        message_id: 'message_id',
      };
      const expectedResponse: Conversation.ConversationMessage = {
        accept_time: new Date('2019-08-24T14:15:22Z'),
        app_message: {
          card_message: {
            choices: [],
            description: 'description',
            height: 'UNSPECIFIED_HEIGHT',
            media_message: {
              url: 'url',
            },
            title: 'title',
          },
          explicit_channel_message: {
            INSTAGRAM: '{ "transcoded_message": "value"}',
          },
          channel_specific_message: {
            WHATSAPP: {
              message_type: 'ORDER_DETAILS',
              message: {
                header: {
                  type: 'image',
                  image: {
                    link: 'URL for the media',
                  },
                },
                body: {
                  text: 'text for the body',
                },
                footer: {
                  text: 'text for the footer',
                },
                payment: {
                  type: 'br',
                  reference_id: 'reference_id',
                  type_of_goods: 'digital-goods',
                  total_amount_value: 100,
                  order: {
                    items: [
                      {
                        retailer_id: 'retailer_id',
                        name: 'name',
                        amount_value: 100,
                        quantity: 1,
                        sale_amount_value: 100,
                      },
                    ],
                    subtotal_value: 100,
                    tax_value: 20,
                    tax_description: 'tax_description',
                    catalog_id: 'catalog_id',
                    expiration_time: 'expiration_time_in_seconds',
                    expiration_description: 'expiration_description',
                    shipping_value: 10,
                    shipping_description: 'shipping_description',
                    discount_value: 0,
                    discount_description: 'discount_description',
                    discount_program_name: 'discount_program_name',
                  },
                  payment_buttons: [
                    {
                      type: 'pix_dynamic_code',
                      code: 'code',
                      merchant_name: 'merchant_name',
                      key: 'key',
                      key_type: 'CPF',
                    },
                    {
                      type: 'payment_link',
                      uri: 'https://example.com/payment/link',
                    },
                  ],
                },
              },
            },
          },
        },
        channel_identity: {
          app_id: 'app_id',
          channel: 'WHATSAPP',
          identity: 'identity',
        },
        contact_id: 'contact_id',
        conversation_id: 'conversation_id',
        direction: 'UNDEFINED_DIRECTION',
        id: 'id',
        metadata: 'metadata',
        injected: true,
      };

      // When
      fixture.get.mockResolvedValue(expectedResponse);
      messagesApi.get = fixture.get;
      const response = await messagesApi.get(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.get).toHaveBeenCalledWith(requestData);
    });

    it('should make a GET request to retrieve a specific app message [Order Status] by its ID', async () => {
      // Given
      const requestData: Conversation.GetMessageRequestData = {
        message_id: 'message_id',
      };
      const expectedResponse: Conversation.ConversationMessage = {
        id: 'id',
        direction: 'TO_CONTACT',
        accept_time: new Date('2019-08-24T14:15:22Z'),
        app_message: {
          card_message: {
            choices: [],
            description: 'description',
            height: 'UNSPECIFIED_HEIGHT',
            media_message: {
              url: 'url',
            },
            title: 'title',
          },
          explicit_channel_message: {
            INSTAGRAM: '{ "transcoded_message": "value"}',
          },
          channel_specific_message: {
            WHATSAPP: {
              message_type: 'ORDER_STATUS',
              message: {
                header: {
                  type: 'video',
                  video: {
                    link: 'URL for the media',
                  },
                },
                body: {
                  text: 'text for the body',
                },
                footer: {
                  text: 'text for the footer',
                },
                payment: {
                  reference_id: 'reference_id',
                  order: {
                    status: 'shipped',
                    description: 'description',
                  },
                },
              },
            },
          },
        },
        channel_identity: {
          app_id: 'app_id',
          channel: 'WHATSAPP',
          identity: 'identity',
        },
        contact_id: 'contact_id',
        conversation_id: 'conversation_id',
        metadata: 'metadata',
        injected: true,
      };

      // When
      fixture.get.mockResolvedValue(expectedResponse);
      messagesApi.get = fixture.get;
      const response = await messagesApi.get(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.get).toHaveBeenCalledWith(requestData);
    });

    // eslint-disable-next-line max-len
    it('should make a GET request to retrieve a specific contact message [Channel specific message - Flow] by its ID', async () => {
      // Given
      const requestData: Conversation.GetMessageRequestData = {
        message_id: 'message_id',
      };
      const expectedResponse: Conversation.ConversationMessage = {
        id: 'id',
        direction: 'TO_APP',
        contact_message: {
          channel_specific_message: {
            message_type: 'nfm_reply',
            message: {
              type: 'nfm_reply',
              nfm_reply: {
                name: 'flow',
                body: 'message body',
                response_json: '{}',
              },
            },
          },
          reply_to: null,
        },
        channel_identity: {
          channel: 'WHATSAPP',
          identity: 'identity',
          app_id: 'app_id',
        },
        conversation_id: 'conversation_id',
        contact_id: 'contact_id',
        metadata: 'metadata',
        accept_time: new Date('2019-08-24T14:15:22Z'),
        sender_id: '',
        processing_mode: 'CONVERSATION',
        injected: false,
      };

      // When
      fixture.get.mockResolvedValue(expectedResponse);
      messagesApi.get = fixture.get;
      const response = await messagesApi.get(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.get).toHaveBeenCalledWith(requestData);
    });
  });

  describe ('listMessages', () => {
    it('should make a GET request to list all the messages sent or received', async () => {
      // Given
      const requestData: Conversation.ListMessagesRequestData = {};
      const mockData: Conversation.ConversationMessage[] = [
        {
          accept_time: new Date('2019-08-24T14:15:22Z'),
          app_message: {
            card_message: {
              choices: [
                {
                  call_message: {
                    title: 'title',
                    phone_number: 'number',
                  },
                  postback_data: 'data',
                },
              ],
              description: 'description',
              height: 'UNSPECIFIED_HEIGHT',
              media_message: {
                url: 'url',
              },
              title: 'title',
            },
            explicit_channel_message: {},
          },
          channel_identity: {
            identity: 'identity',
            app_id: 'app_id',
            channel: 'WHATSAPP',
          },
          contact_id: 'contact_id',
          conversation_id: 'conversation_id',
          direction: 'UNDEFINED_DIRECTION',
          id: 'id',
          metadata: 'metadata',
          injected: true,
        },
      ];
      const expectedResponse = {
        data: mockData,
        hasNextPage: false,
        nextPageValue: '',
        nextPage: jest.fn(),
      };

      // When
      fixture.list.mockResolvedValue(expectedResponse);
      messagesApi.list = fixture.list;
      const response = await messagesApi.list(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(response.data).toBeDefined();
      expect(fixture.list).toHaveBeenCalledWith(requestData);
    });
  });

  describe ('listLastMessagesByChannelIdentity', () => {
    it('should make a POST request to list the last messages related to the channel identities', async () => {
      // Given
      const requestData: Conversation.ListLastMessagesByChannelIdentityRequestData = {
        listLastMessagesByChannelIdentityRequestBody: {
          channel_identities: [
            '4712345678',
          ],
          messages_source: 'DISPATCH_SOURCE',
          direction: 'TO_CONTACT',
        },
      };
      const mockData: Conversation.ConversationMessage[] = [
        {
          id: 'id',
          direction: 'TO_CONTACT',
          app_message: {
            explicit_channel_message: {},
            text_message: {
              text: 'Hello from Sinch - RCS',
            },
            agent: null,
            explicit_channel_omni_message: {},
            channel_specific_message: {},
          },
          channel_identity: {
            channel: 'RCS',
            identity: '4712345678',
            app_id: '',
          },
          conversation_id: '',
          contact_id: '',
          metadata: '',
          accept_time: new Date('2019-08-24T14:15:22Z'),
          sender_id: '',
          processing_mode: 'DISPATCH',
          injected: false,
          message_status: null,
        },
      ];
      const expectedResponse = {
        data: mockData,
        hasNextPage: false,
        nextPageValue: '',
        nextPage: jest.fn(),
      };

      // When
      fixture.listLastMessagesByChannelIdentity.mockResolvedValue(expectedResponse);
      messagesApi.listLastMessagesByChannelIdentity = fixture.listLastMessagesByChannelIdentity;
      const response = await messagesApi.listLastMessagesByChannelIdentity(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(response.data).toBeDefined();
      expect(fixture.listLastMessagesByChannelIdentity).toHaveBeenCalledWith(requestData);
    });
  });

  describe ('sendMessage', () => {
    // Given
    const sendMessageRequest: Omit<Conversation.SendMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.text(textMessageItem),
      },
      message_content_type: 'CONTENT_MARKETING',
    };
    const requestDataWithContactId: Conversation.SendMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send any message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.send.mockResolvedValue(expectedResponse);
        messagesApi.send = fixture.send;
        const response = await messagesApi.send(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.send).toHaveBeenCalledWith(requestData);
      });

    it('should format the ttl field', () => {
      const requestBody: Conversation.SendMessageRequest<Conversation.Recipient> = {
        ...sendMessageRequest,
        ...recipientContactId,
      };
      requestBody.ttl = 20;
      let formattedBody =  messagesApi.performSendMessageRequestBodyTransformation(requestBody);
      expect(formattedBody.ttl).toBe('20s');
      requestBody.ttl = '20';
      formattedBody =  messagesApi.performSendMessageRequestBodyTransformation(requestBody);
      expect(formattedBody.ttl).toBe('20s');
      requestBody.ttl = '20s';
      formattedBody =  messagesApi.performSendMessageRequestBodyTransformation(requestBody);
      expect(formattedBody.ttl).toBe('20s');
    });
  });

  describe ('sendCardMessage', () => {
    // Given
    const sendCardMessageRequest: Omit<Conversation.SendCardMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.card(cardMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendCardMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendCardMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendCardMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendCardMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a card message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendCardMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendCardMessage = fixture.sendCardMessage;
        const response = await messagesApi.sendCardMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendCardMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendCarouselMessage', () => {
    // eslint-disable-next-line max-len
    const sendCarouselMessageRequest: Omit<Conversation.SendCarouselMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.carousel(carouselMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendCarouselMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendCarouselMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendCarouselMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendCarouselMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a carousel message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendCarouselMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendCarouselMessage = fixture.sendCarouselMessage;
        const response = await messagesApi.sendCarouselMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendCarouselMessage).toHaveBeenCalledWith(requestData);
      });

    it('should make a POST request to send a WhatsApp product carousel message', async () => {
      // Given
      const requestData: Conversation.SendCarouselMessageRequestData<Conversation.IdentifiedBy> = {
        sendMessageRequestBody: {
          app_id: 'app_id',
          message: {
            ...Conversation.messageBuilder.carousel(productCarouselMessageItem),
          },
          ...recipientChannelIdentities,
        },
      };

      // When
      fixture.sendCarouselMessage.mockResolvedValue(expectedResponse);
      messagesApi.sendCarouselMessage = fixture.sendCarouselMessage;
      const response = await messagesApi.sendCarouselMessage(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.sendCarouselMessage).toHaveBeenCalledWith(requestData);
      expect(requestData.sendMessageRequestBody.message.carousel_message.message_properties?.catalog_id)
        .toBe('987654321');
      expect(requestData.sendMessageRequestBody.message.carousel_message.cards[0].product?.id).toBe('blue-shirt');
    });
  });

  describe ('sendChoiceMessage', () => {
    const sendChoiceMessageRequest: Omit<Conversation.SendChoiceMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.choice(choiceMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendChoiceMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendChoiceMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendChoiceMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendChoiceMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a choice message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendChoiceMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendChoiceMessage = fixture.sendChoiceMessage;
        const response = await messagesApi.sendChoiceMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendChoiceMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendContactInfoMessage', () => {
    // eslint-disable-next-line max-len
    const sendContactInfoMessageRequest: Omit<Conversation.SendContactInfoMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.contactInfo(contactInfoMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendContactInfoMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendContactInfoMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendContactInfoMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendContactInfoMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a contact info message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendContactInfoMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendContactInfoMessage = fixture.sendContactInfoMessage;
        const response = await messagesApi.sendContactInfoMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendContactInfoMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendListMessage', () => {
    const sendListMessageRequest: Omit<Conversation.SendListMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.list(listMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendListMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendListMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendListMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendListMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a list message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendListMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendListMessage = fixture.sendListMessage;
        const response = await messagesApi.sendListMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendListMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendLocationMessage', () => {
    // eslint-disable-next-line max-len
    const sendLocationMessageRequest: Omit<Conversation.SendLocationMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.location(locationMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendLocationMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendLocationMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendLocationMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendLocationMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a location message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendLocationMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendLocationMessage = fixture.sendLocationMessage;
        const response = await messagesApi.sendLocationMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendLocationMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendMediaMessage', () => {
    const sendMediaMessageRequest: Omit<Conversation.SendMediaMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.media(mediaMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendMediaMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendMediaMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendMediaMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendMediaMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a media message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendMediaMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendMediaMessage = fixture.sendMediaMessage;
        const response = await messagesApi.sendMediaMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendMediaMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendTemplateMessage', () => {
    // eslint-disable-next-line max-len
    const sendTemplateMessageRequest: Omit<Conversation.SendTemplateMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.template(templateMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendTemplateMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendTemplateMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendTemplateMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendTemplateMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a template message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
        // When
        fixture.sendTemplateMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendTemplateMessage = fixture.sendTemplateMessage;
        const response = await messagesApi.sendTemplateMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendTemplateMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('sendTextMessage', () => {
    const sendTextMessageRequest: Omit<Conversation.SendTextMessageRequest<Conversation.Recipient>, 'recipient'> = {
      app_id: 'app_id',
      message: {
        ...Conversation.messageBuilder.text(textMessageItem),
      },
    };
    const requestDataWithContactId: Conversation.SendTextMessageRequestData<Conversation.ContactId> = {
      sendMessageRequestBody: {
        ...sendTextMessageRequest,
        ...recipientContactId,
      },
    };
    const requestDataWithChannelIdentity: Conversation.SendTextMessageRequestData<Conversation.IdentifiedBy> = {
      sendMessageRequestBody: {
        ...sendTextMessageRequest,
        ...recipientChannelIdentities,
      },
    };
    const expectedResponse: Conversation.SendMessageResponse = {
      accepted_time: new Date('2019-08-24T14:15:22Z'),
      message_id: 'message_id',
    };

    test.each([
      ['contact ID', requestDataWithContactId, expectedResponse],
      ['channel identities', requestDataWithChannelIdentity, expectedResponse],
      // eslint-disable-next-line max-len
    ])('should make a POST request to send a text message request from a conversation app to a recipient identified by its %s',
       
      async (_identification, requestData, expectedResponse) => {
      // When
        fixture.sendTextMessage.mockResolvedValue(expectedResponse);
        messagesApi.sendTextMessage = fixture.sendTextMessage;
        const response = await messagesApi.sendTextMessage(requestData);

        // Then
        expect(response).toEqual(expectedResponse);
        expect(fixture.sendTextMessage).toHaveBeenCalledWith(requestData);
      });
  });

  describe ('updateMessageMetadata', () => {
    it('should make a PATCH request to update a message', async () => {
      // Given
      const requestData: Conversation.UpdateMessageRequestData = {
        message_id: 'message_id',
        messages_source: 'CONVERSATION_SOURCE',
        updateMessageRequestBody: {
          metadata: 'new_metadata',
        },
      };
      const expectedResponse: Conversation.ConversationMessage = {
        app_message: {
          card_message: {
            choices: [],
            description: 'description',
            height: 'UNSPECIFIED_HEIGHT',
            media_message: {
              url: 'url',
            },
            title: 'title',
          },
          explicit_channel_message: {},
          explicit_channel_omni_message: {
            WHATSAPP: {
              card_message: {},
            },
            KAKAOTALK: {
              text_message: {
                text: 'text message',
              },
            },
          },
          agent: {
            display_name: 'agent_name',
            type: 'UNKNOWN_AGENT_TYPE',
            picture_url: 'picture_url',
          },
        },
        accept_time: new Date('2019-08-24T14:15:22Z'),
        channel_identity: {
          identity: 'identity',
          channel: 'WHATSAPP',
          app_id: 'app_id',
        },
        contact_id: 'contact_id',
        conversation_id: 'conversation_id',
        direction: 'UNDEFINED_DIRECTION',
        id: 'message_id',
        metadata: 'new_metadata',
        injected: true,
        sender_id: 'sender_id',
        processing_mode: 'CONVERSATION',
      };

      // When
      fixture.update.mockResolvedValue(expectedResponse);
      messagesApi.update = fixture.update;
      const response = await messagesApi.update(requestData);

      // Then
      expect(response).toEqual(expectedResponse);
      expect(fixture.update).toHaveBeenCalledWith(requestData);
    });
  });
});
