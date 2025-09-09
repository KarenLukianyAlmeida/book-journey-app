import axios from "axios";

export interface GoogleBooksVolumeInfo {
  title: string;
  authors?: string[];
  description?: string;
  categories?: string[];
  pageCount?: number;
  imageLinks?: {
    thumbnail?: string;
  };
}

export interface GoogleBooksItem {
  id: string;
  volumeInfo: GoogleBooksVolumeInfo;
}

export interface GoogleBooksResponse {
  items: GoogleBooksItem[];
  totalItems: number;
}

const API_KEY = "";
const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const searchBooks = async (
  query: string
): Promise<GoogleBooksResponse | undefined> => {
  if (!query) {
    return undefined;
  }

  try {
    const response = await axios.get<GoogleBooksResponse>(BASE_URL, {
      params: {
        q: query,
        key: API_KEY,
        maxResults: 20,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    return undefined;
  }
};
