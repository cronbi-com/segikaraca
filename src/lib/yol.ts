// Site içi bağlantıyı taban yoluna göre kurar.
// Örnek: y('/iletisim/') -> '/segikaraca/iletisim/'
const taban = import.meta.env.BASE_URL.replace(/\/$/, '');
export const y = (yol: string) => (/^(https?:|mailto:|tel:|#)/.test(yol) ? yol : `${taban}${yol.startsWith('/') ? yol : `/${yol}`}`);
export const gorsel = (dosya: string) => y(`/gorsel/urun/${dosya}`);
// Aktarılan eski HTML içindeki site içi bağlantıları taban yoluna çevirir.
export const icBaglantilar = (html: string) => html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${taban}/`);
