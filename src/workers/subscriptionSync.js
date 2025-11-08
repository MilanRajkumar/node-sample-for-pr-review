export async function syncSubscription(id) {
  // BAD: no idempotency guard
  // simulate a write/publish
  // e.g., await prisma.subscription.update(...)
  console.log('synced', id); // BAD: log without reqId
  return 'ok';
}
