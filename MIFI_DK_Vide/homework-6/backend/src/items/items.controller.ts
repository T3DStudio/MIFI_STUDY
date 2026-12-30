import { Controller, Get, Post, Body } from '@nestjs/common';
import { ItemsService } from './items.service';
import { Book } from './items.interface';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll(): Book[] {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body: Omit<Book, 'id'>): Book {
    if (!body.title || body.title.trim() === '') {
      throw new Error('Title is required');
    }
    return this.itemsService.create({
      title: body.title.trim(),
      author: body.author ?? '',
      year: body.year ?? 0,
      description: body.description ?? '',
    });
  }
}
