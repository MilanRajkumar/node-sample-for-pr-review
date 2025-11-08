import pino from 'pino';
export const logger = pino();

export function logWithReq(reqId, msg) {
  logger.info({ reqId }, msg);
}
