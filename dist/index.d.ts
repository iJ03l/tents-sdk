import { Payments } from './payments';
import { Webhooks } from './webhooks';
import { TentsConfig } from './types';
export declare class Tents {
    payments: Payments;
    webhooks: Webhooks;
    private client;
    constructor(config: TentsConfig & {
        webhookSecret?: string;
    });
}
export * from './types';
export default Tents;
//# sourceMappingURL=index.d.ts.map