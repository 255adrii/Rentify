import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function guardarClave(clave) {
  const sal = randomBytes(16).toString('hex');
  const hash = scryptSync(clave, sal, 64).toString('hex');
  return sal + ':' + hash;
}

export function coincideClave(clave, guardada) {
  const [sal, hash] = guardada.split(':');
  return timingSafeEqual(scryptSync(clave, sal, 64), Buffer.from(hash, 'hex'));
}
