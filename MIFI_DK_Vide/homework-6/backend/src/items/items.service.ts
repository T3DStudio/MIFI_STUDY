import { Injectable } from '@nestjs/common';
import { Book } from './items.interface';

@Injectable()
export class ItemsService {
  private items: Book[] = [
    { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1967, description: 'Роман о визите дьявола в Москву' },
    { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866, description: 'Психологическая драма о студенте, совершившем убийство' },
    { id: 3, title: 'Война и мир', author: 'Лев Толстой', year: 1869, description: 'Эпопея о русском обществе в эпоху наполеоновских войн' },
    { id: 4, title: 'Анна Каренина', author: 'Лев Толстой', year: 1877, description: 'Трагическая история замужней аристократки' },
    { id: 5, title: 'Идиот', author: 'Фёдор Достоевский', year: 1869, description: 'Повесть о князе Мышкине — «положительно прекрасном человеке»' },
    { id: 6, title: 'Тихий Дон', author: 'Михаил Шолохов', year: 1940, description: 'Эпопея о донском казачестве в Первой мировой и Гражданской войнах' },
    { id: 7, title: 'Доктор Живаго', author: 'Борис Пастернак', year: 1957, description: 'Роман о судьбе русского интеллигента в годы революции' },
    { id: 8, title: 'Собачье сердце', author: 'Михаил Булгаков', year: 1925, description: 'Сатирическая повесть о превращении пса в человека' },
    { id: 9, title: 'Герой нашего времени', author: 'Михаил Лермонтов', year: 1840, description: 'Роман о Печорине — «герое своего времени»' },
    { id: 10, title: 'Евгений Онегин', author: 'Александр Пушкин', year: 1833, description: 'Роман в стихах о жизни русского общества начала XIX века' },
  ];
  private nextId = 11;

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
