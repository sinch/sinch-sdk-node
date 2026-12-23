/**
 * Sinch Node.js Snippet
 * See: https://github.com/sinch/sinch-sdk-node/examples/snippets
 */
import { SinchClient } from '@sinch/sdk-core';
import * as dotenv from 'dotenv';
dotenv.config();

async function main() {
  const projectId = process.env.SINCH_PROJECT_ID ?? 'MY_PROJECT_ID';
  const keyId = process.env.SINCH_KEY_ID ?? 'MY_KEY_ID';
  const keySecret = process.env.SINCH_KEY_SECRET ?? 'MY_KEY_SECRET';

  // The number or prefix to block, in E.164 format, starting with +
  const numberPattern = 'NUMBER_PATTERN';

  const sinch = new SinchClient({ projectId, keyId, keySecret });

  try {
    const response = await sinch.fax.blockRules.create({
      createFaxBlockRuleRequestBody: {
        numberPattern,
      },
    });
    console.log('✅ Successfully created the number blocking rule.');
    console.log(JSON.stringify(response, null, 2));
  } catch (err) {
    console.error(`❌ Failed to create a number blocking rule for ${numberPattern}:`);
    console.error(err);
  }
}

main();
