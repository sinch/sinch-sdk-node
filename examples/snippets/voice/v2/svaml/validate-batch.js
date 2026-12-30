/**
 * Sinch Node.js Snippet
 * See: https://github.com/sinch/sinch-sdk-node/examples/snippets
 */
import { SinchClient, Voice } from '@sinch/sdk-core';
import * as dotenv from 'dotenv';
dotenv.config();

async function main() {
  const projectId = process.env.SINCH_PROJECT_ID ?? 'MY_PROJECT_ID';
  const keyId = process.env.SINCH_KEY_ID ?? 'MY_KEY_ID';
  const keySecret = process.env.SINCH_KEY_SECRET ?? 'MY_KEY_SECRET';

  // The number the calls of the batch are placed from
  const sinchNumber = process.env.SINCH_PHONE_NUMBER ?? 'MY_SINCH_PHONE_NUMBER';

  const sinch = new SinchClient({ projectId, keyId, keySecret });

  try {
    const response = await sinch.voice.v2.svaml.validateBatch({
      validateBatchSvamlRequestBody: {
        svaml: {
          // `@toNumber` is replaced with the value of each entry in `parameters`
          commands: new Voice.v2.CommandsSequenceCreator()
            .dial((dial) => dial
              .to(Voice.v2.Destination.phone('@toNumber'))
              .from(Voice.v2.Destination.phone(sinchNumber))
              .onAnswer((seq) => seq
                .text('Hello, this is an automated reminder from Sinch. Goodbye.', 'Emma', {
                  onFinish: Voice.v2.Calls.hangup(),
                })))
            .build(),
          parameters: [
            { toNumber: 'FIRST_DESTINATION_NUMBER' },
            { toNumber: 'SECOND_DESTINATION_NUMBER' },
          ],
        },
      },
    });
    console.log('✅ Successfully validated the SVAML payload of a Voice v2 batch.');
    console.log(`Response:\n${JSON.stringify(response, null, 2)}`);
  } catch (err) {
    console.error('❌ Failed to validate the SVAML payload of a Voice v2 batch:');
    console.error(err);
  }
}

main();
