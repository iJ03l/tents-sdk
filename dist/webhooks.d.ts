import { WebhookPayload } from './types';
export declare class Webhooks {
    private webhookSecret;
    constructor(webhookSecret: string);
    /**
     * Verify webhook signature
     */
    verify(payload: string, signature: string): boolean;
    /**
     * Parse and verify webhook payload
     */
    constructEvent(payload: string, signature: string): WebhookPayload;
}
//# sourceMappingURL=webhooks.d.ts.map