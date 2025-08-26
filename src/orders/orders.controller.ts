import { Controller, Get, Post, Body, Param, Inject, Query, ParseUUIDPipe, Patch } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { ServicesEnum } from 'src/enums/services.enum';
import { OrderPaginationDto } from './dto/order-pagination.dto';
import { catchError } from 'rxjs';
import { CreateOrderDto, StatusDto } from './dto';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ServicesEnum.ORDER_SERVICE) private readonly clientOrder: ClientProxy
  ) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.clientOrder.send('createOrder', createOrderDto).pipe(
      catchError(error => { throw new RpcException(error) })
    );
  }

  @Get()
  findAll(@Query() orderPaginationDto: OrderPaginationDto) {
    return this.clientOrder.send('findAllOrders', orderPaginationDto).pipe(
      catchError(error => { throw new RpcException(error) })
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.clientOrder.send('findOneOrder', { id }).pipe(
      catchError(error => { throw new RpcException(error) })
    );
  }

  @Patch(':id')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.clientOrder.send('changeStatus', { id, status: statusDto.status }).pipe(
      catchError(error => { throw new RpcException(error) })
    );
  }
}
