import type { Provider } from '@nestjs/common';
import { RuntimeConfigValidationError } from './runtime-config.loader';
import { RuntimeConfig } from './runtime-config.model';
import { RUNTIME_CONFIG } from './runtime-config.provider';

export const ORDERS_TABLE_NAME = 'ORDERS_TABLE_NAME';
export const ORDERS_TABLE_NAME_TOKEN = ORDERS_TABLE_NAME;

/**
 * El nombre de tabla es un valor de configuración, no una constante de los
 * adaptadores. Se valida nuevamente en la frontera para detectar providers de
 * prueba o configuraciones construidas manualmente que entreguen un valor vacío.
 */
export function resolveOrdersTableName(config: RuntimeConfig): string {
  if (!config || typeof config.ordersTableName !== 'string') {
    throw new RuntimeConfigValidationError([
      'No se pudo resolver el nombre de la tabla de órdenes',
    ]);
  }

  const tableName = config.ordersTableName.trim();
  if (!tableName) {
    throw new RuntimeConfigValidationError([
      'El nombre de la tabla de órdenes no puede estar vacío',
    ]);
  }

  return tableName;
}

export const ordersTableNameProvider: Provider = {
  provide: ORDERS_TABLE_NAME,
  useFactory: resolveOrdersTableName,
  inject: [RUNTIME_CONFIG],
};

export const ordersTableNameProviders: Provider[] = [ordersTableNameProvider];
export const OrdersTableNameProvider = ordersTableNameProvider;
export const ORDERS_TABLE_NAME_PROVIDER = ordersTableNameProvider;

export default ordersTableNameProvider;