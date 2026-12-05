import { createHash } from 'node:crypto';

// İlk çizimde gereken betiğin içeriği ve CSP özeti tek kaynaktan gelir.
export const baslangicBetigi = "document.documentElement.setAttribute('data-js','');setTimeout(function(){if(!document.documentElement.hasAttribute('data-belir'))document.documentElement.removeAttribute('data-js');},2500);";
/** @type {`sha256-${string}`} */
export const baslangicBetigiOzeti = `sha256-${createHash('sha256').update(baslangicBetigi).digest('base64')}`;

/** @returns {`connect-src ${string}`} */
export function formBaglantiKurali(adres = '') {
  if (!adres) return "connect-src 'self'";
  const url = new URL(adres);
  const yerel = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.username || url.password || url.hash || (url.protocol !== 'https:' && !(url.protocol === 'http:' && yerel))) {
    throw new Error('Form adresi HTTPS veya yerel geliştirme adresi olmalıdır; kullanıcı bilgisi içeremez.');
  }
  return `connect-src 'self' ${url.origin}`;
}
