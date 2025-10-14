export type Environment = 'production' | 'sandbox';
export interface TentsConfig {
    apiKey: string;
    environment?: Environment;
    timeout?: number;
}
export interface PaymentRequest {
    amount: string | number;
    currency: string;
    description: string;
    redirectUrl: string;
    webhookUrl?: string;
    metadata?: Record<string, any>;
}
export interface PaymentResponse {
    id: string;
    status: 'pending' | 'completed' | 'failed' | 'expired';
    amount: string;
    currency: string;
    checkoutUrl: string;
    createdAt: string;
    expiresAt: string;
}
export interface RefundRequest {
    paymentId: string;
    amount?: string | number;
    reason?: string;
}
export interface RefundResponse {
    id: string;
    paymentId: string;
    amount: string;
    status: 'pending' | 'completed' | 'failed';
    createdAt: string;
}
export interface WebhookPayload {
    event: string;
    data: PaymentResponse;
    timestamp: string;
    signature: string;
}
export declare class TentsError extends Error {
    statusCode?: number | undefined;
    code?: string | undefined;
    details?: any | undefined;
    constructor(message: string, statusCode?: number | undefined, code?: string | undefined, details?: any | undefined);
}
//# sourceMappingURL=types.d.ts.map