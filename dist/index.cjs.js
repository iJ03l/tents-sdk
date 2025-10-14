'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var axios = require('axios');
var crypto = require('crypto');

class TentsError extends Error {
    constructor(message, statusCode, code, details) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        this.name = 'TentsError';
    }
}

function handleApiError(error) {
    if (error.response) {
        // API responded with error
        throw new TentsError(error.response.data?.message || 'API request failed', error.response.status, error.response.data?.code, error.response.data);
    }
    else if (error.request) {
        // Request made but no response
        throw new TentsError('No response from API server', 0, 'NETWORK_ERROR');
    }
    else {
        // Something else happened
        throw new TentsError(error.message || 'Unknown error occurred', undefined, 'UNKNOWN_ERROR');
    }
}

function validateAmount(amount) {
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (isNaN(numAmount) || numAmount <= 0) {
        throw new Error('Amount must be a positive number');
    }
}
function validateCurrency(currency) {
    const validCurrencies = ['USD', 'EUR', 'GBP', 'BTC', 'ETH', 'USDT'];
    if (!validCurrencies.includes(currency.toUpperCase())) {
        throw new Error(`Currency must be one of: ${validCurrencies.join(', ')}`);
    }
}
function validateUrl(url) {
    try {
        new URL(url);
    }
    catch {
        throw new Error('Invalid URL provided');
    }
}
function validateApiKey(apiKey) {
    if (!apiKey || apiKey.trim().length === 0) {
        throw new Error('API key is required');
    }
}

class TentsClient {
    constructor(config) {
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
        this.client.interceptors.response.use(response => response, error => handleApiError(error));
    }
    async get(path, config) {
        const response = await this.client.get(path, config);
        return response.data;
    }
    async post(path, data, config) {
        const response = await this.client.post(path, data, config);
        return response.data;
    }
    async put(path, data, config) {
        const response = await this.client.put(path, data, config);
        return response.data;
    }
    async delete(path, config) {
        const response = await this.client.delete(path, config);
        return response.data;
    }
}

class Payments {
    constructor(client) {
        this.client = client;
    }
    async create(request) {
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
        return this.client.post('/payments', payload);
    }
    async get(paymentId) {
        if (!paymentId) {
            throw new Error('Payment ID is required');
        }
        return this.client.get(`/payments/${paymentId}`);
    }
    async list(params) {
        return this.client.get('/payments', { params });
    }
    async refund(request) {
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
        return this.client.post(`/payments/${request.paymentId}/refunds`, payload);
    }
}

class Webhooks {
    constructor(webhookSecret) {
        this.webhookSecret = webhookSecret;
    }
    /**
     * Verify webhook signature
     */
    verify(payload, signature) {
        if (!this.webhookSecret) {
            throw new Error('Webhook secret is required for verification');
        }
        const expectedSignature = crypto
            .createHmac('sha256', this.webhookSecret)
            .update(payload)
            .digest('hex');
        return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
    }
    /**
     * Parse and verify webhook payload
     */
    constructEvent(payload, signature) {
        if (!this.verify(payload, signature)) {
            throw new Error('Invalid webhook signature');
        }
        try {
            return JSON.parse(payload);
        }
        catch {
            throw new Error('Invalid webhook payload format');
        }
    }
}

class Tents {
    constructor(config) {
        this.client = new TentsClient(config);
        this.payments = new Payments(this.client);
        this.webhooks = new Webhooks(config.webhookSecret || '');
    }
}

exports.Tents = Tents;
exports.TentsError = TentsError;
exports.default = Tents;
//# sourceMappingURL=index.cjs.js.map
