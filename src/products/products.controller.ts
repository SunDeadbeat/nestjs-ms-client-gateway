import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { PaginationDto } from 'src/common/dto';
import { ServicesEnum } from 'src/enums/services.enum';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(ServicesEnum.PRODUCT_SERVICE) private readonly clientProduct: ClientProxy
  ) {}

  @Post()
  create(@Body() createProducDto: CreateProductDto) {
    return this.clientProduct.send({ cmd: 'create' }, createProducDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.clientProduct.send({ cmd: 'findAll' }, paginationDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto
  ) {
    return this.clientProduct.send({ cmd: 'update' }, { id, ...updateProductDto });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.clientProduct.send({ cmd: 'findOne' }, { id });
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.clientProduct.send({ cmd: 'remove' }, { id });
  }
}
