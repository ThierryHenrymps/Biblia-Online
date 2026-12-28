import type { Verse } from '@/types/bible';

/** Lista provisória: trocar pelos textos da tradução escolhida. */
const MESSAGES: Verse[] = [
  { id: 'sl-37-5', text: 'Entrega o teu caminho ao Senhor, confia nEle, e Ele tudo fará.', reference: 'Salmos 37:5' },
  { id: 'sl-23-1', text: 'O Senhor é o meu pastor; nada me faltará.', reference: 'Salmos 23:1' },
  { id: 'mt-11-28', text: 'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.', reference: 'Mateus 11:28' },
  { id: 'fp-4-13', text: 'Posso todas as coisas naquele que me fortalece.', reference: 'Filipenses 4:13' },
  { id: 'sl-46-1', text: 'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.', reference: 'Salmos 46:1' },
  { id: 'jo-3-16', text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.', reference: 'João 3:16' },
  { id: 'lc-1-37', text: 'Porque para Deus nada é impossível.', reference: 'Lucas 1:37' },
];

export function getMessages(): Verse[] {
  return MESSAGES;
}

/** A mesma mensagem durante o dia todo, mudando no dia seguinte. */
export function getMessageOfDay(date: Date): Verse {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return MESSAGES[day % MESSAGES.length];
}
