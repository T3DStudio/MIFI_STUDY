import { useState, useEffect } from 'react';
import { Book } from './types';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/items');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Ошибка при загрузке книг:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAdd = async (book: Omit<Book, 'id'>) => {
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
      });
      const newBook = await response.json();
      setBooks((prev) => [...prev, newBook]);
    } catch (error) {
      console.error('Ошибка при добавлении книги:', error);
    }
  };

  if (loading) {
    return <p>Загрузка...</p>;
  }

  return (
    <div className="app">
      <h1>Каталог книг</h1>
      <BookForm onAdd={handleAdd} />
      <BookList books={books} />
    </div>
  );
}
