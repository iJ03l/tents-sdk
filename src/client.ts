import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { TentsConfig, Environment } from './types';
import { handleApiError } from './utils/errors';
import { validateApiKey } from './utils/validators';

export class TentsClient {
  private client: AxiosInstance;
  private apiKey: string;
  private environment: Environment;

  constructor(config: TentsConfig) {
    validateApiKey(config.apiKey);

    this.apiKey = config.apiKey;
    this.environment = config.environment || 'production';

    const baseURL = this.environment === 'production'
      ? 'https://api.tents.io/v1'
      : 'https://sandbox-api.tents.io/v1';

    this.client = axios.create({
      baseURL,
      timeout: config.timeout || 30000,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        'User-Agent': 'tents-sdk/1.0.0'
      }
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      response => response,
      error => handleApiError(error)
    );
  }

  async get<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(path, config);
    return response.data;
  }

  async post<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(path, data, config);
    return response.data;
  }

  async put<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(path, data, config);
    return response.data;
  }

  async delete<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(path, config);
    return response.data;
  }
}