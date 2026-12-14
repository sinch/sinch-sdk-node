import { BlockRulesApi, FaxService, Fax } from '../../../../src';
import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'assert';
import { PageResult } from '@sinch/sdk-client';
import { mockserverHosts } from '../../../e2e/hosts';

const RULE_ID = '01K8F3M2Q7ZQ5V8N4T6R2Y1C9D';

let blockRulesApi: BlockRulesApi;
let blockRule: Fax.FaxBlockRule;
let listResponse: PageResult<Fax.FaxBlockRule>;
let blockRulesList: Fax.FaxBlockRule[];
let pagesIteration: number;
let deleteBlockRuleResponse: void;

Given('the Fax service "BlockRules" is available', () => {
  const faxService = new FaxService({
    projectId: 'tinyfrog-jump-high-over-lilypadbasin',
    keyId: 'keyId',
    keySecret: 'keySecret',
    authHostname: mockserverHosts.authHostname,
    faxHostname: mockserverHosts.faxHostname,
  });
  blockRulesApi = faxService.blockRules;
});

When('I send a request to create a new Fax Block Rule', async () => {
  const response = await blockRulesApi.create({
    createFaxBlockRuleRequestBody: {
      numberPattern: '+1415555',
      inbound: true,
      outbound: true,
      enabled: true,
      notes: 'Unwanted sender range',
    },
  });
  assert.ok(response.faxBlockRule);
  blockRule = response.faxBlockRule;
});

Then('the Fax Block Rule is created', () => {
  assert.equal(blockRule.id, RULE_ID);
  assert.equal(blockRule.projectId, '123coffee-dada-beef-cafe-baadc0de5678');
  assert.equal(blockRule.numberPattern, '+1415555');
  assert.equal(blockRule.direction, 'both');
  assert.equal(blockRule.inbound, true);
  assert.equal(blockRule.outbound, true);
  assert.equal(blockRule.enabled, true);
  assert.equal(blockRule.notes, 'Unwanted sender range');
  assert.deepEqual(blockRule.createdAt, new Date('2026-10-27T15:04:05Z'));
  assert.deepEqual(blockRule.updatedAt, new Date('2026-10-27T15:04:05Z'));
});

When('I send a request to retrieve a Fax Block Rule', async () => {
  const response = await blockRulesApi.get({ id: RULE_ID });
  assert.ok(response.faxBlockRule);
  blockRule = response.faxBlockRule;
});

Then('the response contains the Fax Block Rule details', () => {
  assert.equal(blockRule.id, RULE_ID);
  assert.equal(blockRule.numberPattern, '+1415555');
  assert.equal(blockRule.direction, 'both');
  assert.equal(blockRule.enabled, true);
  assert.equal(blockRule.notes, 'Unwanted sender range');
});

When('I send a request to list the Fax Block Rules', async () => {
  listResponse = await blockRulesApi.list({ pageSize: 2 });
});

Then('the response contains {string} Fax Block Rules', (expectedAnswer: string) => {
  const expectedCount = parseInt(expectedAnswer, 10);
  assert.equal(listResponse.data.length, expectedCount);
  assert.equal(listResponse.data[0].id, RULE_ID);
  assert.equal(listResponse.data[1].faxNumber, '+18592521793');
});

When('I send a request to list all the Fax Block Rules', async () => {
  blockRulesList = [];
  for await (const rule of blockRulesApi.list({ pageSize: 2 })) {
    blockRulesList.push(rule);
  }
});

When('I iterate manually over the Fax Block Rules pages', async () => {
  blockRulesList = [];
  listResponse = await blockRulesApi.list({ pageSize: 2 });
  blockRulesList.push(...listResponse.data);
  pagesIteration = 1;
  let reachedEndOfPages = false;
  while (!reachedEndOfPages) {
    if (listResponse.hasNextPage) {
      listResponse = await listResponse.nextPage();
      blockRulesList.push(...listResponse.data);
      pagesIteration++;
    } else {
      reachedEndOfPages = true;
    }
  }
});

Then('the Fax Block Rules list contains {string} Fax Block Rules', (expectedAnswer: string) => {
  const expectedCount = parseInt(expectedAnswer, 10);
  assert.equal(blockRulesList.length, expectedCount);
});

Then('the Fax Block Rules iteration result contains the data from {string} pages', (expectedAnswer: string) => {
  const expectedPagesCount = parseInt(expectedAnswer, 10);
  assert.equal(pagesIteration, expectedPagesCount);
});

When('I send a request to update a Fax Block Rule', async () => {
  const response = await blockRulesApi.update({
    id: RULE_ID,
    updateFaxBlockRuleRequestBody: { enabled: false },
  });
  assert.ok(response.faxBlockRule);
  blockRule = response.faxBlockRule;
});

Then('the Fax Block Rule is updated', () => {
  assert.equal(blockRule.id, RULE_ID);
  assert.equal(blockRule.enabled, false);
  assert.equal(blockRule.notes, 'Unwanted sender range');
  assert.deepEqual(blockRule.updatedAt, new Date('2026-10-27T16:20:00Z'));
});

When('I send a request to patch a Fax Block Rule', async () => {
  const response = await blockRulesApi.patch({
    id: RULE_ID,
    patchFaxBlockRuleRequestBody: { notes: 'Updated note' },
  });
  assert.ok(response.faxBlockRule);
  blockRule = response.faxBlockRule;
});

Then('the Fax Block Rule is patched', () => {
  assert.equal(blockRule.id, RULE_ID);
  assert.equal(blockRule.enabled, true);
  assert.equal(blockRule.notes, 'Updated note');
  assert.deepEqual(blockRule.updatedAt, new Date('2026-10-27T16:20:00Z'));
});

When('I send a request to remove a Fax Block Rule', async () => {
  deleteBlockRuleResponse = await blockRulesApi.delete({ id: RULE_ID });
});

Then('the delete Fax Block Rule response contains no data', () => {
  assert.equal(deleteBlockRuleResponse, undefined);
});
