import { Injectable, OnModuleInit } from '@nestjs/common';
import { Book } from './items.interface';

@Injectable()
export class ItemsService implements OnModuleInit {
  private items: Book[] = [];
  private nextId = 1;

  async onModuleInit() {
    try {
      const response = await fetch('https://dummyjson.com/c/b507-1ac6-4786-9f4f');
      const rawBooks = await response.json();
      this.items = rawBooks.map((book: Record<string, unknown>, index: number) => ({
        id: this.nextId + index,
        title: String(book.title),
        author: String(book.author),
        year: new Date(String(book.published)).getFullYear(),
        description: String(book.description),
      }));
      this.nextId += rawBooks.length;
    } catch {
      this.items = [];
    }
  }

  findAll(): Book[] {
    return this.items;
  }

  search(title?: string, author?: string, year?: string): Book[] {
    return this.items.filter((book) => {
      if (title && !book.title.toLowerCase().includes(title.toLowerCase())) {
        return false;
      }
      if (author && !book.author.toLowerCase().includes(author.toLowerCase())) {
        return false;
      }
      if (year && String(book.year) !== year) {
        return false;
      }
      return true;
    });
  }

  create(book: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      ...book,
      id: this.nextId++,
    };
    this.items.push(newBook);
    return newBook;
  }
}
