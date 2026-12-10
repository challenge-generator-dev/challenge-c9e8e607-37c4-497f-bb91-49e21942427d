import 'reflect-metadata';

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import {
  loadRuntimeConfig,
  RuntimeConfigValidationError,
} from './config/runtime-config.loader';

const DEFAULT_PORT = 3000;

function resolvePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`El puerto configurado no es válido: ${rawPort}`);
  }
  return port;
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');

  // La configuración se valida antes de construir el grafo de Nest: un entorno
  // incompleto debe detener el arranque en lugar de fallar en la primera petición.
  const config = loadRuntimeConfig(process.env);
  logger.log(
    `Configuración validada para la tabla ${config.ordersTableName} en ${config.awsRegion}`,
  );

  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port);
  logger.log(`API de órdenes disponible en http://localhost:${port}`);
}

bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');

  if (error instanceof RuntimeConfigValidationError) {
    logger.error(
      `Configuración de ejecución inválida: ${error.issues.join(' | ')}`,
    );
  } else if (error instanceof Error) {
    logger.error(`No fue posible iniciar la API: ${error.message}`);
  } else {
    logger.error('No fue posible iniciar la API por un error desconocido');
  }

  process.exit(1);
});