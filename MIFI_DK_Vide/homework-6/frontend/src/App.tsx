import { useState, useEffect, useCallback, useMemo } from 'react';
import { Book } from './types';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import { SearchBar } from './components/SearchBar';
import { SortBar } from './components/SortBar';

type SortField = 'title' | 'author' | 'year';
type SortDirection = 'asc' | 'desc';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortField, setSortField] = useState<SortField>('year');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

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

  const handleSort = (field: SortField, direction: SortDirection) => {
    setSortField(field);
    setSortDirection(direction);
  };

  const sortedBooks = useMemo(() => {
    return [...books].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'title':
          comparison = a.title.localeCompare(b.title, 'ru');
          break;
        case 'author':
          comparison = a.author.localeCompare(b.author, 'ru');
          break;
        case 'year':
          comparison = a.year - b.year;
          break;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [books, sortField, sortDirection]);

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
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-lg text-gray-600 animate-pulse">Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-8 tracking-tight">
          Каталог книг
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm font-medium">{error}</p>
          </div>
        )}

        <SearchBar onSearch={handleSearch} />

        <div className="mt-6">
          <BookForm onAdd={handleAdd} onError={setError} />
        </div>

        <SortBar onSort={handleSort} />

        <div className="mt-6">
          <BookList books={sortedBooks} />
        </div>
      </div>
    </div>
  );
}
