import got from 'got';

export async function fetchUser(userId) {
  // BAD: no timeout/retry
  const url = 'https://httpbin.org/delay/2';
  const res = await got.get(url).json();
  console.log('fetched user', userId); // BAD: log without reqId
  return res;
}
