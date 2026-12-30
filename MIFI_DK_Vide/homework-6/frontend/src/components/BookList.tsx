import { Book } from '../types';

interface BookListProps {
  books: Book[];
}

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return <p className="empty">Книги не найдены</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book.id}>
          <strong>{book.title}</strong> — {book.author} ({book.year})
          {book.description && <p>{book.description}</p>}
        </li>
      ))}
    </ul>
  );
}
