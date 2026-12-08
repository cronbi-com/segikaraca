import veri from '../icerik/canli-icerik.json';
import { y } from './yol';

export type Bolum = { tur: string; html: string; id?: string };
type CanliKayit = { baslik: string; etiket?: string; giris?: string; bolumler: Bolum[] };

export const canliIcerik: Record<string, CanliKayit> = veri;

export const canliYollar = (html: string) => html.replace(
  /\b(href|src)="(\/(?!\/)[^"]*)"/g,
  (_, attr: string, yol: string) => `${attr}="${y(yol)}"`,
);
