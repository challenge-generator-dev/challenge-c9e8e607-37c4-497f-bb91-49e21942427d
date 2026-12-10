import { Controller, Get, Inject } from '@nestjs/common';

import { OrdersRuntime } from '../../application/runtime/orders-runtime';
import { RuntimeStatus } from '../../application/runtime/runtime-status.model';

@Controller('health')
export class HealthController {
  constructor(
    @Inject(OrdersRuntime)
    private readonly ordersRuntime: OrdersRuntime,
  ) {}

  @Get()
  async getHealth(): Promise<RuntimeStatus> {
    return this.ordersRuntime.assertReady();
  }
}