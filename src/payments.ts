import { TentsClient } from './client';
import {
  PaymentRequest,
  PaymentResponse,
  RefundRequest,
  RefundResponse
} from './types';
import {
  validateAmount,
  validateCurrency,
  validateUrl
} from './utils/validators';

export class Payments {
  constructor(private client: TentsClient) {}

  async create(request: PaymentRequest): Promise<PaymentResponse> {
    // Validate input
    validateAmount(request.amount);
    validateCurrency(request.currency);
    validateUrl(request.redirectUrl);

    if (request.webhookUrl) {
      validateUrl(request.webhookUrl);
    }

    // Normalize amount to string
    const payload = {
      ...request,
      amount: request.amount.toString()
    };

    return this.client.post<PaymentResponse>('/payments', payload);
  }

  async get(paymentId: string): Promise<PaymentResponse> {
    if (!paymentId) {
      throw new Error('Payment ID is required');
    }

    return this.client.get<PaymentResponse>(`/payments/${paymentId}`);
  }

  async list(params?: {
    limit?: number;
    offset?: number;
    status?: string;
  }): Promise<{ payments: PaymentResponse[]; total: number }> {
    return this.client.get('/payments', { params });
  }

  async refund(request: RefundRequest): Promise<RefundResponse> {
    if (!request.paymentId) {
      throw new Error('Payment ID is required');
    }

    if (request.amount) {
      validateAmount(request.amount);
    }

    const payload = {
      amount: request.amount?.toString(),
      reason: request.reason
    };

    return this.client.post<RefundResponse>(
      `/payments/${request.paymentId}/refunds`,
      payload
    );
  }
}