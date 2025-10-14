import { TentsClient } from './client';
import { PaymentRequest, PaymentResponse, RefundRequest, RefundResponse } from './types';
export declare class Payments {
    private client;
    constructor(client: TentsClient);
    create(request: PaymentRequest): Promise<PaymentResponse>;
    get(paymentId: string): Promise<PaymentResponse>;
    list(params?: {
        limit?: number;
        offset?: number;
        status?: string;
    }): Promise<{
        payments: PaymentResponse[];
        total: number;
    }>;
    refund(request: RefundRequest): Promise<RefundResponse>;
}
//# sourceMappingURL=payments.d.ts.map