import { useState } from 'react';
import { Book } from '../types';

interface BookFormProps {
  onAdd: (book: Omit<Book, 'id'>) => void;
}

export function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({
        title: title.trim(),
        author: author.trim(),
        year: year ? parseInt(year, 10) : 0,
        description: description.trim(),
      });
      setTitle('');
      setAuthor('');
      setYear('');
      setDescription('');
    }
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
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
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
