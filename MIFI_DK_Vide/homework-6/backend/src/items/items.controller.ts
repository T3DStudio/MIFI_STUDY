import { Controller, Get, Post, Body, Query, HttpException, HttpStatus } from '@nestjs/common';
import { ItemsService } from './items.service';
import { Book } from './items.interface';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll(
    @Query('title') title?: string,
    @Query('author') author?: string,
    @Query('year') year?: string,
  ): Book[] {
    if (title || author || year) {
      return this.itemsService.search(title, author, year);
    }
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body: Omit<Book, 'id'>): Book {
    if (!body.title || body.title.trim() === '') {
      throw new HttpException('Название книги не может быть пустым', HttpStatus.BAD_REQUEST);
    }
    if (!body.author || body.author.trim() === '') {
      throw new HttpException('Автор не может быть пустым', HttpStatus.BAD_REQUEST);
    }
    if (!body.year || body.year < 1) {
      throw new HttpException('Год выпуска должен быть не меньше 1', HttpStatus.BAD_REQUEST);
    }
    return this.itemsService.create({
      title: body.title.trim(),
      author: body.author.trim(),
      year: body.year,
      description: body.description ?? '',
    });
  }
}
