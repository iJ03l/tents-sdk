import crypto from 'crypto';
import { WebhookPayload } from './types';

export class Webhooks {
  constructor(private webhookSecret: string) {}

  /**
   * Verify webhook signature
   */
  verify(payload: string, signature: string): boolean {
    if (!this.webhookSecret) {
      throw new Error('Webhook secret is required for verification');
    }

    const expectedSignature = crypto
      .createHmac('sha256', this.webhookSecret)
      .update(payload)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  }

  /**
   * Parse and verify webhook payload
   */
  constructEvent(
    payload: string,
    signature: string
  ): WebhookPayload {
    if (!this.verify(payload, signature)) {
      throw new Error('Invalid webhook signature');
    }

    try {
      return JSON.parse(payload) as WebhookPayload;
    } catch {
      throw new Error('Invalid webhook payload format');
    }
  }
}