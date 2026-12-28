export type Testament = 'antigo' | 'novo';

export interface Book {
  id: string;
  name: string;
  testament: Testament;
  chapters: number;
}

export interface Verse {
  /** Identificador estável, usado também para salvar favoritos. */
  id: string;
  text: string;
  reference: string;
}
