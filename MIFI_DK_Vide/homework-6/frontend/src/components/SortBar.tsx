import { useState } from 'react';

type SortField = 'title' | 'author' | 'year';
type SortDirection = 'asc' | 'desc';

interface SortBarProps {
  onSort: (field: SortField, direction: SortDirection) => void;
}

export function SortBar({ onSort }: SortBarProps) {
  const [field, setField] = useState<SortField>('year');
  const [direction, setDirection] = useState<SortDirection>('desc');

  const handleFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newField = e.target.value as SortField;
    setField(newField);
    onSort(newField, direction);
  };

  const handleToggleDirection = () => {
    const newDirection = direction === 'asc' ? 'desc' : 'asc';
    setDirection(newDirection);
    onSort(field, newDirection);
  };

  return (
    <div className="flex items-center gap-3 mt-6 bg-white rounded-xl shadow-md p-5">
      <h2 className="text-lg font-semibold text-slate-700">Сортировка</h2>
      <div className="flex items-center gap-2">
        <select
          value={field}
          onChange={handleFieldChange}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
        >
          <option value="title">По названию</option>
          <option value="author">По автору</option>
          <option value="year">По году</option>
        </select>
        <button
          onClick={handleToggleDirection}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white font-medium rounded-lg transition-colors duration-150 flex items-center gap-1"
        >
          {direction === 'asc' ? '↑ По возрастанию' : '↓ По убыванию'}
        </button>
      </div>
    </div>
  );
}
