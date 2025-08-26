import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ServicesEnum } from 'src/enums/services.enum';
import { config } from '../config';

@Module({
  controllers: [OrdersController],
  imports: [
    ClientsModule.register([{
      name: ServicesEnum.ORDER_SERVICE,
      transport: Transport.TCP,
      options: {
        host: config.ORDERS_MICROSERVICE_HOST,
        port: config.ORDERS_MICROSERVICE_PORT,
      },
    },
    ]),
  ],
})
export class OrdersModule {}
