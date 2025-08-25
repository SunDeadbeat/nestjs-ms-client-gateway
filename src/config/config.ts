import { Logger } from '@nestjs/common';
import joi from 'joi';
import 'dotenv/config';

interface EnvVars {
  PORT: number;
  PRODUCTS_MICROSERVICE_HOST: string;
  PRODUCTS_MICROSERVICE_PORT: number;
  ORDERS_MICROSERVICE_HOST: string;
  ORDERS_MICROSERVICE_PORT: number;
}

const logger = new Logger('Config');
const envSchema = joi.object({
  PORT: joi.number().required(),
  PRODUCTS_MICROSERVICE_HOST: joi.string().required(),
  PRODUCTS_MICROSERVICE_PORT: joi.number().required(),
  ORDERS_MICROSERVICE_HOST: joi.string().required(),
  ORDERS_MICROSERVICE_PORT: joi.number().required(),
});

const { error, value } = envSchema.validate(process.env, {
  allowUnknown: true,
  abortEarly: false,
});

if (error) {
  logger.error('Invalid environment variables:', error.message);
  process.exit(1);
}

const envVars: EnvVars = value as EnvVars;

export const config = {
  PORT: envVars.PORT,
  PRODUCTS_MICROSERVICE_HOST: envVars.PRODUCTS_MICROSERVICE_HOST,
  PRODUCTS_MICROSERVICE_PORT: envVars.PRODUCTS_MICROSERVICE_PORT,
  ORDERS_MICROSERVICE_HOST: envVars.ORDERS_MICROSERVICE_HOST,
  ORDERS_MICROSERVICE_PORT: envVars.ORDERS_MICROSERVICE_PORT,
};
