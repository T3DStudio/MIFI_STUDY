import { useState } from 'react';

interface SearchBarProps {
  onSearch: (title: string, author: string, year: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(title.trim(), author.trim(), year.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название книги"
      />
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Автор"
      />
      <input
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Год выпуска"
      />
      <button type="submit">Поиск</button>
    </form>
  );
}
