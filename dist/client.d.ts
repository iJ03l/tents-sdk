import { AxiosRequestConfig } from 'axios';
import { TentsConfig } from './types';
export declare class TentsClient {
    private client;
    private apiKey;
    private environment;
    constructor(config: TentsConfig);
    get<T>(path: string, config?: AxiosRequestConfig): Promise<T>;
    post<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    put<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    delete<T>(path: string, config?: AxiosRequestConfig): Promise<T>;
}
//# sourceMappingURL=client.d.ts.map