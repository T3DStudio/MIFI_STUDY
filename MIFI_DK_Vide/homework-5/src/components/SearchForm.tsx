import { useRef } from 'react';
import type { SearchFormProps } from '../types'

export default function SearchForm({ defaultValue, onSearch, onClear }: SearchFormProps)
{
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <form
            className="mb-4 flex gap-2"
            onSubmit={(e) => {
                e.preventDefault();
                const query = inputRef.current?.value ?? '';
                onSearch(query);
            }}>
            <input
                ref         = {inputRef}
                name        = "search"
                type        = "search"
                placeholder = "Введите название товара"
                defaultValue= {defaultValue}
                className   = "flex-1 rounded-lg border border-slate-300 px-4 py-2"
            />
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                Найти
            </button>
            <button
                type="button"
                onClick={() => {
                    inputRef.current!.value = '';
                    onClear();
                }} className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100">
                Сбросить
            </button>
        </form>
    )
}