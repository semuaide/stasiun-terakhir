import raw from "./books.json";

export interface BookChapter {
  title: string;
  text: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  summary: string;
  chapters: BookChapter[];
}

export const BOOKS: Book[] = raw as Book[];
