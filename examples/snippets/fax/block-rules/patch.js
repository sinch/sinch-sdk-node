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

  // The number blocking rule ID you want to patch
  const blockRuleId = 'BLOCK_RULE_ID';

  const sinch = new SinchClient({ projectId, keyId, keySecret });

  try {
    const response = await sinch.fax.blockRules.patch({
      id: blockRuleId,
      patchFaxBlockRuleRequestBody: {
        notes: 'Updated note',
      },
    });
    console.log('✅ Successfully patched the number blocking rule.');
    console.log(JSON.stringify(response, null, 2));
  } catch (err) {
    console.error(`❌ Failed to patch the number blocking rule with ID ${blockRuleId}:`);
    console.error(err);
  }
}

main();
