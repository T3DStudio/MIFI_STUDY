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
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-700 mb-1">Добавить книгу</h2>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название книги"
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Автор"
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      <input
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Год выпуска"
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
        rows={3}
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-150"
      >
        Добавить
      </button>
    </form>
  );
}
