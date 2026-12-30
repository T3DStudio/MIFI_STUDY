import { useState, useEffect, useCallback } from 'react';
import { Book } from './types';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import { SearchBar } from './components/SearchBar';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBooks = useCallback(async (params?: URLSearchParams) => {
    try {
      const url = params ? `/api/items?${params.toString()}` : '/api/items';
      const response = await fetch(url);
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Ошибка при загрузке книг:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearch = (title: string, author: string, year: string) => {
    const params = new URLSearchParams();
    if (title) params.set('title', title);
    if (author) params.set('author', author);
    if (year) params.set('year', year);
    if (params.size === 0) {
      fetchBooks();
    } else {
      fetchBooks(params);
    }
  };

  const handleAdd = async (book: Omit<Book, 'id'>) => {
    setError('');
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Ошибка при добавлении книги');
      }
      const newBook = await response.json();
      setBooks((prev) => [...prev, newBook]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      setError(message);
    }
  };

  if (loading) {
    return <p>Загрузка...</p>;
  }

  return (
    <div className="app">
      <h1>Каталог книг</h1>
      {error && <p className="error">{error}</p>}
      <SearchBar onSearch={handleSearch} />
      <BookForm onAdd={handleAdd} onError={setError} />
      <BookList books={books} />
    </div>
  );
}
