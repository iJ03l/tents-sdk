import { TentsError } from '../types';

export function handleApiError(error: any): never {
  if (error.response) {
    // API responded with error
    throw new TentsError(
      error.response.data?.message || 'API request failed',
      error.response.status,
      error.response.data?.code,
      error.response.data
    );
  } else if (error.request) {
    // Request made but no response
    throw new TentsError(
      'No response from API server',
      0,
      'NETWORK_ERROR'
    );
  } else {
    // Something else happened
    throw new TentsError(
      error.message || 'Unknown error occurred',
      undefined,
      'UNKNOWN_ERROR'
    );
  }
}