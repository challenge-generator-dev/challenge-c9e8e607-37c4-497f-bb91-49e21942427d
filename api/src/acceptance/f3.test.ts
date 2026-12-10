import {
  DynamoDbClientLike,
  DynamoDbOrderReader,
  OrderStorageError,
} from '../infrastructure/dynamodb/dynamodb-order-reader';

interface ScanCommandShape {
  input: {
    TableName?: string;
    ExclusiveStartKey?: Record<string, unknown>;
  };
}

function fakeClient(send: jest.Mock): DynamoDbClientLike {
  return {
    send: (command: unknown): Promise<unknown> => send(command) as Promise<unknown>,
  };
}

function storedOrder(orderId: string, customerName: string): Record<string, unknown> {
  return {
    orderId,
    customerName,
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPrice: 12.5,
      },
    ],
    status: 'PENDING',
    total: 25,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  };
}

describe('DynamoDbOrderReader', () => {
  it('reads and maps every page of orders', async () => {
    const continuationToken = { orderId: 'order-1' };
    const send = jest
      .fn()
      .mockResolvedValueOnce({
        Items: [storedOrder('order-1', 'Ada Lovelace')],
        LastEvaluatedKey: continuationToken,
      })
      .mockResolvedValueOnce({
        Items: [storedOrder('order-2', 'Grace Hopper')],
      });
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    const orders = await reader.list();

    expect(orders.map((order) => order.orderId)).toEqual(['order-1', 'order-2']);
    expect(orders.map((order) => order.customerName)).toEqual([
      'Ada Lovelace',
      'Grace Hopper',
    ]);
    expect(send).toHaveBeenCalledTimes(2);

    const firstCommand = send.mock.calls[0][0] as ScanCommandShape;
    const secondCommand = send.mock.calls[1][0] as ScanCommandShape;
    expect(firstCommand.input.TableName).toBe('orders-table');
    expect(firstCommand.input.ExclusiveStartKey).toBeUndefined();
    expect(secondCommand.input.TableName).toBe('orders-table');
    expect(secondCommand.input.ExclusiveStartKey).toEqual(continuationToken);
  });

  it('returns an empty collection when no orders exist', async () => {
    const send = jest.fn().mockResolvedValue({ Items: [] });
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    await expect(reader.list()).resolves.toEqual([]);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('maps a DynamoDB read failure to a storage error', async () => {
    const send = jest
      .fn()
      .mockResolvedValueOnce({
        Items: [storedOrder('order-1', 'Ada Lovelace')],
        LastEvaluatedKey: { orderId: 'order-1' },
      })
      .mockRejectedValueOnce(
        Object.assign(new Error('DynamoDB no disponible'), {
          name: 'InternalServerError',
        }),
      );
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    await expect(reader.list()).rejects.toBeInstanceOf(OrderStorageError);
    expect(send).toHaveBeenCalledTimes(2);
  });
});