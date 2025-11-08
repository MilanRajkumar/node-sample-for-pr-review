import { logger } from '../logger.js';

export async function syncSubscription(id, opts = {}) {
  // GOOD: idempotency guard
  const idempotencyKey = `sync:${id}`;
  const seen = opts.dedupe?.seen || new Set();
  if (seen.has(idempotencyKey)) {
    logger.info({ id, idempotencyKey }, 'skip duplicate');
    return 'skip';
  }
  seen.add(idempotencyKey);

  // simulate a write/publish
  // e.g., await prisma.subscription.update(...)
  logger.info({ id, idempotencyKey }, 'synced');
  return 'ok';
}
