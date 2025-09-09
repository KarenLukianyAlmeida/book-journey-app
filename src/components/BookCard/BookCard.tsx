import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
} from "@mui/material";
import type { GoogleBooksItem } from "../../api/googleBooks";
import "./BookCard.css";

interface BookCardProps {
  book: GoogleBooksItem;
  onAddBook: (book: GoogleBooksItem) => void;
}

function BookCard({ book, onAddBook }: BookCardProps) {
  const title = book.volumeInfo.title;
  const imageUrl =
    book.volumeInfo.imageLinks?.thumbnail ||
    "https://via.placeholder.com/128x192.png?text=Sem+Capa";

  return (
    <Card className="book-card">
      <CardMedia component="img" height="192" image={imageUrl} alt={title} />
      <CardContent>
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          className="book-card-title"
        >
          {title}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          variant="contained"
          onClick={() => onAddBook(book)}
        >
          Quero Ler
        </Button>
      </CardActions>
    </Card>
  );
}

export default BookCard;
