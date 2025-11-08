import { logger } from './logger.js';
import { fetchUser } from './http/client.js';
import { syncSubscription } from './workers/subscriptionSync.js';

async function main() {
  console.log('start'); // BAD: no reqId
  await fetchUser('u1'); // BAD: not passing reqId
  await syncSubscription('sub-2'); // BAD: no idempotency data
  console.log('done'); // BAD: no reqId
}

main().catch(e => logger.error({ err: e }, 'failed'));
