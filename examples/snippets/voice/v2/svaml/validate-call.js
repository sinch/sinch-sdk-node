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

  const sinch = new SinchClient({ projectId, keyId, keySecret });

  try {
    const response = await sinch.voice.v2.svaml.validateCall({
      validateCallSvamlRequestBody: {
        svaml: {
          commands: new Voice.v2.CommandsSequenceCreator()
            .text('Hello, your call is now connected.', 'Emma')
            .build(),
        },
      },
    });
    console.log('✅ Successfully validated the SVAML payload of a Voice v2 call.');
    console.log(`Response:\n${JSON.stringify(response, null, 2)}`);
  } catch (err) {
    console.error('❌ Failed to validate the SVAML payload of a Voice v2 call:');
    console.error(err);
  }
}

main();
