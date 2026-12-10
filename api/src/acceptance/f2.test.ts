import { CreateOrderInput } from '../domain/orders/create-order-input.model';
import {
  DynamoDbOrderCreator,
  OrderConflictError,
  OrderValidationError,
} from '../infrastructure/dynamodb/dynamodb-order-creator';

function buildInput(overrides: Record<string, unknown> = {}): CreateOrderInput {
  return {
    customerName: 'Ada Lovelace',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 1, unitPrice: 4.25 },
    ],
    ...overrides,
  } as CreateOrderInput;
}

describe('DynamoDbOrderCreator', () => {
  it('persists a valid order with a conditional put', async () => {
    const send = jest.fn().mockResolvedValue({});
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );

    const order = await creator.create(buildInput());

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as {
      input: {
        TableName: string;
        ConditionExpression: string;
        Item: Record<string, unknown>;
      };
    };
    expect(command.input.TableName).toBe('orders-table');
    expect(command.input.ConditionExpression).toContain(
      'attribute_not_exists(orderId)',
    );
    expect(command.input.Item.orderId).toBe(order.orderId);
    expect(command.input.Item.status).toBe('PENDING');
    expect(order.orderId).toEqual(expect.any(String));
    expect(order.status).toBe('PENDING');
    expect(order.total).toBe(25.25);
    expect(order.items).toHaveLength(2);
    expect(order.createdAt).toEqual(expect.any(String));
    expect(order.updatedAt).toBe(order.createdAt);
  });

  it('rejects an invalid order before writing', async () => {
    const send = jest.fn();
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );
    const invalid = buildInput({
      items: [{ productId: 'product-1', quantity: 0, unitPrice: 10 }],
    });

    await expect(creator.create(invalid)).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(send).not.toHaveBeenCalled();
  });

  it('does not overwrite an existing order', async () => {
    const conditional = new Error('The conditional request failed');
    conditional.name = 'ConditionalCheckFailedException';
    const send = jest.fn().mockRejectedValue(conditional);
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );

    await expect(creator.create(buildInput())).rejects.toBeInstanceOf(
      OrderConflictError,
    );
    expect(send).toHaveBeenCalledTimes(1);
  });
});