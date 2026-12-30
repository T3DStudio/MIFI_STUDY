import { useState } from 'react';
import { Book } from '../types';

interface BookFormProps {
  onAdd: (book: Omit<Book, 'id'>) => void;
  onError: (message: string) => void;
}

export function BookForm({ onAdd, onError }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      onError('Название книги не может быть пустым');
      return;
    }
    if (!author.trim()) {
      onError('Автор не может быть пустым');
      return;
    }
    const yearNum = year ? parseInt(year, 10) : 0;
    if (!year || yearNum < 1) {
      onError('Год выпуска должен быть не меньше 1');
      return;
    }

    onAdd({
      title: title.trim(),
      author: author.trim(),
      year: yearNum,
      description: description.trim(),
    });
    setTitle('');
    setAuthor('');
    setYear('');
    setDescription('');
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
