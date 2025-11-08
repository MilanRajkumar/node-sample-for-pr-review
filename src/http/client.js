import got from 'got';
import { logger } from '../logger.js';

export async function fetchUser(userId, reqId) {
  // GOOD: explicit timeout + small retry
  const client = got.extend({
    timeout: { request: 5000 },
    retry: { limit: 2 }
  });
  const url = 'https://httpbin.org/delay/1';
  const res = await client.get(url).json();
  logger.info({ reqId, url }, 'fetched user');
  return res;
}
