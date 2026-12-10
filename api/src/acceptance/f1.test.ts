import {
  OrdersRuntime,
  RuntimeConfigurationError,
  StorageReadinessError,
} from '../application/runtime/orders-runtime';
import { RuntimeConfig } from '../config/runtime-config.model';

function buildConfig(overrides: Record<string, unknown> = {}): RuntimeConfig {
  return {
    awsRegion: 'us-east-1',
    ordersTableName: 'orders-table',
    ...overrides,
  } as RuntimeConfig;
}

describe('OrdersRuntime', () => {
  it('reports a ready environment', async () => {
    const check = jest.fn().mockResolvedValue({ status: 'UP' });
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const status = await runtime.assertReady();

    expect(status.status).toBe('READY');
    expect(status.checks.length).toBeGreaterThan(0);
    expect(status.checks.every((entry) => entry.status === 'UP')).toBe(true);
    expect(status.timestamp).toEqual(expect.any(String));
    expect(JSON.stringify(status)).toContain('orders-table');
    expect(JSON.stringify(status)).not.toMatch(
      /secret|credential|password|token/i,
    );
    expect(check).toHaveBeenCalledTimes(1);
  });

  it('fails readiness when required configuration is missing', async () => {
    const check = jest.fn();
    const runtime = new OrdersRuntime(
      buildConfig({ ordersTableName: '' }),
      { check } as never,
    );

    await expect(runtime.assertReady()).rejects.toBeInstanceOf(
      RuntimeConfigurationError,
    );
    await expect(runtime.assertReady()).rejects.toThrow(/ordersTableName/);
    expect(check).not.toHaveBeenCalled();
  });

  it('fails readiness when DynamoDB is unreachable', async () => {
    const timeout = Object.assign(
      new Error('connect ETIMEDOUT 10.0.0.8:443'),
      { code: 'ETIMEDOUT' },
    );
    const check = jest.fn().mockRejectedValue(timeout);
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const rejection = await runtime.assertReady().then(
      () => null,
      (error: unknown) => error,
    );

    expect(rejection).toBeInstanceOf(StorageReadinessError);
    expect((rejection as StorageReadinessError).kind).toBe('CONNECTIVITY');
    expect(rejection).not.toBeInstanceOf(RuntimeConfigurationError);
  });

  it('does not expose credentials in readiness failures', async () => {
    const secret = 'super-secret-material-123';
    const token = 'session-token-xyz';
    const raw = new Error(
      `request failed with secretAccessKey=${secret} sessionToken=${token}`,
    );
    raw.name = 'CredentialsProviderError';
    const check = jest.fn().mockRejectedValue(raw);
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const rejection = await runtime.assertReady().then(
      () => null,
      (error: unknown) => error,
    );

    expect(rejection).toBeInstanceOf(StorageReadinessError);
    const publicError = rejection as StorageReadinessError;
    expect(publicError.message).not.toContain(secret);
    expect(publicError.message).not.toContain(token);
    expect(JSON.stringify(publicError)).not.toContain(secret);
    expect(JSON.stringify(publicError)).not.toContain(token);
    expect((publicError as { cause?: unknown }).cause).toBeUndefined();
  });
});