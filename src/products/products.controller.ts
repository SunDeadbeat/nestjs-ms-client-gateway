import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  constructor() {}

  @Post()
  create() {
    return 'crear producto';
  }

  @Get()
  findAll() {
    return 'obtener los productos';
  }

  @Patch()
  update() {
    return 'actualiza un producto';
  }

  @Get()
  findOne() {
    return 'obtener un producto';
  }

  @Delete()
  remove() {
    return 'eliminar un producto';
  }
}
