export function validateAmount(amount: string | number): void {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount) || numAmount <= 0) {
    throw new Error('Amount must be a positive number');
  }
}

export function validateCurrency(currency: string): void {
  const validCurrencies = ['USD', 'EUR', 'GBP', 'BTC', 'ETH', 'USDT'];
  
  if (!validCurrencies.includes(currency.toUpperCase())) {
    throw new Error(`Currency must be one of: ${validCurrencies.join(', ')}`);
  }
}

export function validateUrl(url: string): void {
  try {
    new URL(url);
  } catch {
    throw new Error('Invalid URL provided');
  }
}

export function validateApiKey(apiKey: string): void {
  if (!apiKey || apiKey.trim().length === 0) {
    throw new Error('API key is required');
  }
}