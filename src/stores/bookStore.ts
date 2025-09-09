import { create } from "zustand";

export type BookStatus = "quero-ler" | "lendo" | "lidos" | "interrompidos";

export interface Book {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
  category?: string;
  pageCount?: number;
  description?: string;
  status: BookStatus;
  isFavorite: boolean;
  startDate?: string;
  finishDate?: string;
  interruptionReason?: string;
  notes?: string;
}

interface BookState {
  books: Book[];
  addBook: (bookToAdd: Book) => void;
  removeBook: (id: string) => void;
  updateBookStatus: (
    id: string,
    newStatus: BookStatus,
    date?: string,
    reason?: string
  ) => void;
  toggleFavorite: (id: string) => void;
  updateBookDetails: (id: string, updates: Partial<Book>) => void;
}

export const useBookStore = create<BookState>((set) => ({
  books: [],

  addBook: (bookToAdd) =>
    set((state) => {
      if (state.books.some((book) => book.id === bookToAdd.id)) {
        console.warn(
          `Livro com ID ${bookToAdd.id} já existe na lista e não será adicionado novamente.`
        );
        return state;
      }
      return { books: [...state.books, bookToAdd] };
    }),

  removeBook: (id) =>
    set((state) => ({
      books: state.books.filter((book) => book.id !== id),
    })),

  updateBookStatus: (id, newStatus, date, reason) =>
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id
          ? {
              ...book,
              status: newStatus,
              startDate: newStatus === "lendo" && date ? date : book.startDate,
              finishDate: newStatus === "lidos" && date ? date : undefined,
              interruptionReason:
                newStatus === "interrompidos" && reason ? reason : undefined,
              ...(newStatus === "quero-ler" && {
                startDate: undefined,
                finishDate: undefined,
                interruptionReason: undefined,
              }),
            }
          : book
      ),
    })),

  toggleFavorite: (id) =>
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id ? { ...book, isFavorite: !book.isFavorite } : book
      ),
    })),

  updateBookDetails: (id, updates) =>
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id ? { ...book, ...updates } : book
      ),
    })),
}));
