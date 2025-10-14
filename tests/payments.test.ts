import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Tents } from '../src';

describe('Payments', () => {
  let tents: Tents;

  beforeEach(() => {
    tents = new Tents({
      apiKey: 'test_api_key',
      environment: 'sandbox'
    });
  });

  it('should validate payment amount', async () => {
    await expect(
      tents.payments.create({
        amount: -100,
        currency: 'USD',
        description: 'Test',
        redirectUrl: 'https://example.com'
      })
    ).rejects.toThrow('Amount must be a positive number');
  });

  it('should validate currency', async () => {
    await expect(
      tents.payments.create({
        amount: 100,
        currency: 'INVALID',
        description: 'Test',
        redirectUrl: 'https://example.com'
      })
    ).rejects.toThrow('Currency must be one of');
  });
});