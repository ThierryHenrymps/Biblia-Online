import { getVerse } from '@/services/bible';
import type { Verse } from '@/types/bible';

/** Quantos dias aparecem na tela de mensagens, contando com hoje. */
const DAYS_SHOWN = 30;

/** Um versículo por dia, nesta ordem; no fim, recomeça. O texto vem da própria tradução. */
export const MESSAGE_IDS = `
  salmos-37-5 joao-3-16 filipenses-4-13 salmos-46-1 mateus-11-28 isaias-41-10 salmos-23-1
  mateus-19-26 josue-1-9 romanos-8-28 proverbios-3-5 jeremias-29-11 salmos-121-2 joao-14-27
  salmos-27-1 isaias-40-31 mateus-6-33 2-timoteo-1-7 salmos-118-24 1-corintios-13-13
  romanos-8-31 lamentacoes-3-22 salmos-34-8 joao-14-6 filipenses-4-6 salmos-91-1 hebreus-11-1
  naum-1-7 salmos-119-105 joao-8-12 romanos-12-12 salmos-30-5 1-joao-4-19 mateus-5-9
  proverbios-16-3 salmos-55-22 joao-16-33 efesios-2-8 salmos-103-2 isaias-26-3 romanos-15-13
  salmos-100-5 mateus-7-7 tiago-1-5 hebreus-13-8 salmos-56-3 deuteronomio-31-6 joao-11-25
  colossenses-3-23 salmos-145-18 2-corintios-5-17 salmos-34-18 proverbios-17-17 joao-15-5
  sofonias-3-17 salmos-4-8 romanos-5-8 1-joao-1-9 salmos-133-1 proverbios-18-10
  isaias-43-2 miqueias-6-8 joao-13-34 salmos-19-1 hebreus-4-16 numeros-6-24
  1-corintios-16-14 apocalipse-3-20 salmos-90-12 2-corintios-12-9 salmos-16-11 efesios-4-32
  mateus-5-16 salmos-62-1 habacuque-3-18 proverbios-31-30 salmos-136-1 joao-10-11
  1-corintios-10-13 salmos-150-6 colossenses-3-15 isaias-54-10 salmos-126-5 1-joao-4-8
  salmos-32-8 apocalipse-21-4 salmos-40-1 romanos-10-13 proverbios-15-1 salmos-138-8
  1-tessalonicenses-5-17 joao-6-35 salmos-23-4
`.trim().split(/\s+/);

/** Tira o que só faz sentido dentro do capítulo: título do salmo, aspas soltas e vírgula no fim. */
const clean = (text: string) =>
  text
    .replace(/[“”]/g, '')
    .replace(/ -(?=[a-z])/g, '-')
    .replace(/^(?:(?:Para|Salmo|Cântico|Oração|Instrução|Masquil|Mictão)\b[^:]*|\([^)]*\)):\s*/, '')
    .replace(/[,;:]$/, '.')
    .trim();

/** A mesma mensagem durante o dia todo, mudando no dia seguinte. */
export function getMessageOfDay(date: Date): Verse {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  const id = MESSAGE_IDS[day % MESSAGE_IDS.length];
  const verse = getVerse(id);
  if (!verse) throw new Error(`Mensagem com versículo inexistente: ${id}`);
  return { ...verse, text: clean(verse.text) };
}

/** Os dias mostrados na tela de mensagens, de hoje para trás. */
export function getMessageDays(today: Date): Date[] {
  return Array.from(
    { length: DAYS_SHOWN },
    (_, index) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - index),
  );
}
