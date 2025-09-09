import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Grid,
  CircularProgress,
  Typography,
} from "@mui/material";
import {
  searchBooks,
  type GoogleBooksResponse,
  type GoogleBooksItem,
} from "../api/googleBooks";
import { useBookStore, type Book } from "../stores/bookStore";
import BookCard from "../components/BookCard/BookCard";

function HomePage() {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<GoogleBooksItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const addBook = useBookStore((state) => state.addBook);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    const response = await searchBooks(query);

    if (response && response.items) {
      setResults(response.items);
    } else {
      setResults([]);
      setError("Nenhum livro encontrado. Tente outra busca!");
    }
    setLoading(false);
  };

  const handleAddBook = (bookItem: GoogleBooksItem) => {
    // Mapeia os dados da API para o nosso tipo 'Book' do Zustand
    const newBook: Book = {
      id: bookItem.id,
      title: bookItem.volumeInfo.title,
      author: bookItem.volumeInfo.authors
        ? bookItem.volumeInfo.authors.join(", ")
        : "Autor Desconhecido",
      imageUrl:
        bookItem.volumeInfo.imageLinks?.thumbnail ||
        "https://via.placeholder.com/128x192.png?text=Sem+Capa",
      category: bookItem.volumeInfo.categories?.[0],
      pageCount: bookItem.volumeInfo.pageCount,
      description: bookItem.volumeInfo.description,
      status: "quero-ler", // O status inicial é sempre "quero-ler"
      isFavorite: false,
    };
    addBook(newBook);
    alert(`"${newBook.title}" foi adicionado à sua lista de "Quero Ler"!`);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Procurar Livros
      </Typography>
      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <TextField
          label="Buscar por título"
          variant="outlined"
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />
        <Button
          variant="contained"
          onClick={handleSearch}
          disabled={loading || query === ""}
        >
          Buscar
        </Button>
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>
          {error}
        </Typography>
      )}

      <Grid container spacing={3}>
        {results.map((book) => (
          <Box
            key={book.id}
            sx={{
              p: 1,
              width: { xs: "100%", sm: "50%", md: "33.3%", lg: "25%" },
            }}
          >
            <BookCard book={book} onAddBook={handleAddBook} />
          </Box>
        ))}
      </Grid>
    </Box>
  );
}

export default HomePage;
