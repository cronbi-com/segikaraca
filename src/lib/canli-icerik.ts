import veri from '../icerik/canli-icerik.json';
import { y } from './yol';

type Bolum = { tur: string; html: string };
type CanliKayit = { baslik: string; etiket?: string; giris?: string; bolumler: Bolum[] };

export const canliIcerik = Object.fromEntries(
  Object.entries(veri).map(([yol, kayit]) => [
    yol,
    {
      ...kayit,
      html: kayit.bolumler.map(({ tur, html }) =>
        `<section data-canli-bolum="${tur || 'metin'}">${html}</section>`,
      ).join('\n'),
    },
  ]),
) as Record<string, CanliKayit & { html: string }>;

export const canliYollar = (html: string) => html.replace(
  /\b(href|src)="(\/(?!\/)[^"]*)"/g,
  (_, attr: string, yol: string) => `${attr}="${y(yol)}"`,
);
