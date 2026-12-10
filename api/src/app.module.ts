import { Module, Provider } from '@nestjs/common';

import { ORDER_CREATOR_PORT } from './application/ports/order-creator.port';
import { ORDER_READER_PORT } from './application/ports/order-reader.port';
import { ORDER_REMOVER_PORT } from './application/ports/order-remover.port';
import { ORDER_UPDATER_PORT } from './application/ports/order-updater.port';
import { STORAGE_HEALTH_PORT } from './application/ports/storage-health.port';
import { OrdersRuntime } from './application/runtime/orders-runtime';
import { ORDERS_TABLE_NAME, ordersTableNameProvider } from './config/orders-table-name.provider';
import { loadRuntimeConfig } from './config/runtime-config.loader';
import { runtimeConfigProvider } from './config/runtime-config.provider';
import {
  DYNAMODB_DOCUMENT_CLIENT,
  dynamodbDocumentClientProvider,
} from './infrastructure/dynamodb/dynamodb-client.provider';
import { DynamoDbOrderCreator } from './infrastructure/dynamodb/dynamodb-order-creator';
import { DynamoDbOrderReader } from './infrastructure/dynamodb/dynamodb-order-reader';
import { DynamoDbOrderRemover } from './infrastructure/dynamodb/dynamodb-order-remover';
import { DynamoDbOrderUpdater } from './infrastructure/dynamodb/dynamodb-order-updater';
import { DynamoDbOrdersRepository } from './infrastructure/dynamodb/dynamodb-orders.repository';
import { DynamoDbStorageHealth } from './infrastructure/dynamodb/dynamodb-storage-health';
import { OrderMapper } from './infrastructure/dynamodb/order.mapper';
import { HealthController } from './infrastructure/http/health.controller';
import { OrdersController } from './infrastructure/http/orders.controller';

// Cada adaptador concreto se construye una sola vez en su puerto de aplicación.
// Todos reciben el mismo cliente documental y el nombre de tabla desde el
// contenedor de DI, de modo que ninguna clase se registra como provider sin
// sus argumentos. Los controladores solo conocen los puertos, nunca el SDK.
const infrastructureProviders: Provider[] = [
  runtimeConfigProvider,
  ordersTableNameProvider,
  dynamodbDocumentClientProvider,
  OrderMapper,
  {
    provide: DynamoDbOrdersRepository,
    useClass: DynamoDbOrdersRepository,
  },
  {
    provide: DynamoDbStorageHealth,
    useFactory: (ordersRepository: DynamoDbOrdersRepository) =>
      new DynamoDbStorageHealth(ordersRepository),
    inject: [DynamoDbOrdersRepository],
  },
];

const adapterPortProviders: Provider[] = [
  {
    provide: ORDER_CREATOR_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderCreator>[0],
      tableName: string,
    ) => new DynamoDbOrderCreator(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_READER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderReader>[0],
      tableName: string,
    ) => new DynamoDbOrderReader(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_UPDATER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderUpdater>[0],
      tableName: string,
    ) => new DynamoDbOrderUpdater(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_REMOVER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderRemover>[0],
      tableName: string,
    ) => new DynamoDbOrderRemover(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
];

const applicationProviders: Provider[] = [
  {
    provide: OrdersRuntime,
    useFactory: (storageHealth: DynamoDbStorageHealth) =>
      new OrdersRuntime(loadRuntimeConfig(process.env), storageHealth),
    inject: [DynamoDbStorageHealth],
  },
  {
    provide: STORAGE_HEALTH_PORT,
    useExisting: DynamoDbStorageHealth,
  },
];

@Module({
  controllers: [HealthController, OrdersController],
  providers: [...infrastructureProviders, ...adapterPortProviders, ...applicationProviders],
  exports: [OrdersRuntime, DynamoDbOrdersRepository],
})
export class AppModule {}