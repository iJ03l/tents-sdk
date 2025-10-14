import { TentsClient } from './client';
import { Payments } from './payments';
import { Webhooks } from './webhooks';
import { TentsConfig } from './types';

export class Tents {
  public payments: Payments;
  public webhooks: Webhooks;
  private client: TentsClient;

  constructor(config: TentsConfig & { webhookSecret?: string }) {
    this.client = new TentsClient(config);
    this.payments = new Payments(this.client);
    this.webhooks = new Webhooks(config.webhookSecret || '');
  }
}

// Export types
export * from './types';

// Default export
export default Tents;