import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ServicesEnum } from 'src/enums/services.enum';
import { config } from '../config';

@Module({
  controllers: [ProductsController],
  imports: [
    ClientsModule.register([{
      name: ServicesEnum.PRODUCT_SERVICE,
      transport: Transport.TCP,
      options: {
        host: config.PRODUCTS_MICROSERVICE_HOST,
        port: config.PRODUCTS_MICROSERVICE_PORT,
      },
    },
    ]),
  ],
})
export class ProductsModule { }
