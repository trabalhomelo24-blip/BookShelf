// src/types/book.ts

export type ReadingStatus = 'QUERO_LER' | 'LENDO' | 'LIDO' | 'PAUSADO' | 'ABANDONADO';

export interface Book {
  id: string;           // identificador único
  title: string;        // título do livro (obrigatório)
  author: string;       // autor do livro (obrigatório)
  genre?: string;       // gênero literário (opcional)
  year?: number;        // ano de publicação (opcional)
  pages?: number;       // total de páginas (opcional)
  rating?: number;      // avaliação de 1-5 estrelas (opcional)
  synopsis?: string;    // sinopse/descrição (opcional)
  cover?: string;       // URL da capa (opcional)
  status?: ReadingStatus; // status de leitura (opcional)
}