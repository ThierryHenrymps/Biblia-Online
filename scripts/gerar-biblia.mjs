// Transforma o arquivo da Bíblia Livre (eBible.org) em um JSON por livro.
// Uso: node scripts/gerar-biblia.mjs caminho/porbr2018_vpl.txt
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = 'src/data/biblia';
const ids = [...readFileSync('src/constants/books.ts', 'utf8').matchAll(/id: '([^']+)'.*chapters: (\d+)/g)];

const books = new Map();
for (const line of readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const match = line.match(/^(\S+) (\d+):(\d+)(?: (.*))?$/);
  if (!match) {
    if (line.trim()) throw new Error(`Linha estranha: ${line}`);
    continue;
  }
  const [, code, chapter, verse, raw = ''] = match;
  // Os colchetes marcam palavras acrescentadas pelos tradutores; tiramos só os sinais (e um "}" perdido).
  const text = raw.replace(/[[\]}]/g, '').replace(/\s+/g, ' ').replace(/ ([,.;:?!])/g, '$1').trim();
  if (!books.has(code)) books.set(code, []);
  const chapters = books.get(code);
  (chapters[chapter - 1] ??= [])[verse - 1] = text;
}

// No arquivo original, Marcos 5:19 ficou grudado no 5:18.
const mark5 = books.get('MAR')[4];
const cut = mark5[17].indexOf('Porém Jesus não lhe permitiu');
if (mark5[18] === undefined && cut > 0) {
  mark5[18] = mark5[17].slice(cut);
  mark5[17] = mark5[17].slice(0, cut).trim();
}

if (books.size !== 66 || ids.length !== 66) throw new Error('Esperava 66 livros');
let total = 0;
[...books.values()].forEach((chapters, index) => {
  const [, id, count] = ids[index];
  if (chapters.length !== Number(count)) throw new Error(`Capítulos errados em ${id}`);
  chapters.forEach((verses, c) => {
    for (let v = 0; v < verses.length; v++) {
      if (verses[v] === undefined) throw new Error(`Falta ${id} ${c + 1}:${v + 1}`);
      if (!verses[v]) console.log(`Vazio no original: ${id} ${c + 1}:${v + 1}`);
      total++;
    }
  });
  writeFileSync(`${OUT}/${id}.json`, JSON.stringify(chapters));
});

const lines = ids.map(([, id]) => `  '${id}': () => require('./${id}.json'),`);
writeFileSync(
  `${OUT}/index.ts`,
  `// Gerado por scripts/gerar-biblia.mjs. Cada livro só é carregado quando é aberto.\nexport const BIBLE_TEXT: Record<string, () => string[][]> = {\n${lines.join('\n')}\n};\n`,
);
console.log(`${total} versículos em ${books.size} livros`);
