import { logger, logWithReq } from './logger.js';
import { fetchUser } from './http/client.js';
import { syncSubscription } from './workers/subscriptionSync.js';

async function main() {
  const reqId = 'req-123';
  logWithReq(reqId, 'start');
  await fetchUser('u1', reqId);
  await syncSubscription('sub-1', { dedupe: { seen: new Set() } });
  logWithReq(reqId, 'done');
}

main().catch(e => logger.error({ err: e }, 'failed'));
