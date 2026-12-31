import { Book } from '../types';

interface BookListProps {
  books: Book[];
}

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return (
      <p className="text-center text-gray-500 py-8 text-base">
        Книги не найдены
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {books.map((book) => (
        <li
          key={book.id}
          className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow duration-150"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold flex-shrink-0 mt-0.5">
              {book.id}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <strong className="text-slate-800 text-base">{book.title}</strong>
                <span className="text-slate-500 text-sm">— {book.author}</span>
                <span className="text-slate-400 text-sm">({book.year})</span>
              </div>
              {book.description && (
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  {book.description}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
