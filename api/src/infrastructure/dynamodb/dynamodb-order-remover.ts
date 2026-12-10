import { DeleteCommand } from '@aws-sdk/lib-dynamodb';
import type { OrderRemoverPort } from '../../application/ports/order-remover.port';
import { OrderNotFoundError } from '../../domain/orders/orders.errors';

export interface DynamoDbOrderRemoverClient {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbOrderRemoverOptions {
  tableName?: string;
  ordersTableName?: string;
}

const CONDITIONAL_ORDER_EXISTS = 'attribute_exists(#orderId)';

export class DynamoDbOrderRemover implements OrderRemoverPort {
  private readonly client: DynamoDbOrderRemoverClient;
  private readonly tableName: string;

  constructor(
    client: DynamoDbOrderRemoverClient,
    tableNameOrOptions?: string | DynamoDbOrderRemoverOptions,
  ) {
    if (!client || typeof client.send !== 'function') {
      throw new TypeError('Se requiere un cliente de DynamoDB con operación send');
    }

    this.client = client;

    if (typeof tableNameOrOptions === 'string') {
      this.tableName = resolveTableName(tableNameOrOptions);
      return;
    }

    this.tableName = resolveTableName(
      tableNameOrOptions?.tableName ?? tableNameOrOptions?.ordersTableName,
    );
  }

  async remove(id: string): Promise<void> {
    const orderId = typeof id === 'string' ? id.trim() : '';
    if (!orderId) {
      throw new OrderNotFoundError(id);
    }

    try {
      await this.client.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { orderId },
          ConditionExpression: CONDITIONAL_ORDER_EXISTS,
          ExpressionAttributeNames: {
            '#orderId': 'orderId',
          },
          ReturnValues: 'NONE',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw error;
    }
  }
}

function resolveTableName(candidate?: string): string {
  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim();
  }

  const configuredTableName = process.env.ORDERS_TABLE_NAME;
  if (typeof configuredTableName === 'string' && configuredTableName.trim().length > 0) {
    return configuredTableName.trim();
  }

  return 'orders';
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const name = (error as { name?: unknown }).name;
  const code = (error as { code?: unknown }).code;
  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException'
  );
}