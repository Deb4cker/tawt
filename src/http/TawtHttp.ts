import { TawtHttpError } from './TawtHttpError';
import { TawtHttpResponse } from './TawtHttpResponse';

/**
 * HTTP client with fluent API.
 */
export class TawtHttp {
    private _baseUrl: string = '';
    private _headers: Record<string, string> = {};
    private _timeout: number = 30000; // 30 seconds default

    /**
     * Set base URL for all requests.
     */
    public baseUrl(url: string): this {
        this._baseUrl = url.endsWith('/') ? url.slice(0, -1) : url;
        return this;
    }

    /**
     * Set a single header.
     */
    public header(key: string, value: string): this {
        this._headers[key] = value;
        return this;
    }

    /**
     * Set multiple headers at once.
     */
    public headers(headers: Record<string, string>): this {
        this._headers = { ...this._headers, ...headers };
        return this;
    }

    /**
     * Set request timeout in milliseconds.
     */
    public timeout(ms: number): this {
        this._timeout = ms;
        return this;
    }

    /**
     * Set Bearer token authorization header.
     */
    public bearer(token: string): this {
        this._headers['Authorization'] = `Bearer ${token}`;
        return this;
    }

    /**
     * Set Basic authentication header.
     */
    public basic(username: string, password: string): this {
        const encoded = btoa(`${username}:${password}`);
        this._headers['Authorization'] = `Basic ${encoded}`;
        return this;
    }

    /**
     * Perform a GET request.
     */
    public async get<T = any>(url: string): Promise<TawtHttpResponse<T>> {
        return this.request<T>('GET', url);
    }

    /**
     * Perform a POST request.
     */
    public async post<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return this.request<T>('POST', url, body);
    }

    /**
     * Perform a PUT request.
     */
    public async put<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return this.request<T>('PUT', url, body);
    }

    /**
     * Perform a DELETE request.
     */
    public async delete<T = any>(url: string): Promise<TawtHttpResponse<T>> {
        return this.request<T>('DELETE', url);
    }

    /**
     * Perform a PATCH request.
     */
    public async patch<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return this.request<T>('PATCH', url, body);
    }

    /**
     * Core request method.
     */
    private async request<T>(
        method: string,
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        const fullUrl = this.buildUrl(url);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this._timeout);

        try {
            const options: RequestInit = {
                method,
                headers: this.buildHeaders(body),
                signal: controller.signal,
            };

            if (body !== undefined && method !== 'GET') {
                options.body = this.serializeBody(body);
            }

            const response = await fetch(fullUrl, options);
            clearTimeout(timeoutId);

            const data = await this.parseResponse<T>(response);

            if (!response.ok) {
                throw new TawtHttpError(
                    `HTTP ${response.status}: ${response.statusText}`,
                    response.status,
                    response.statusText,
                    fullUrl,
                    data
                );
            }

            return new TawtHttpResponse<T>(
                data,
                response.status,
                response.statusText,
                response.headers,
                response.ok,
                fullUrl
            );
        } catch (error) {
            clearTimeout(timeoutId);

            if (error instanceof TawtHttpError) {
                throw error;
            }

            if (error instanceof Error && error.name === 'AbortError') {
                throw new TawtHttpError(
                    `Request timeout after ${this._timeout}ms`,
                    0,
                    'Timeout',
                    fullUrl
                );
            }

            throw new TawtHttpError(
                error instanceof Error ? error.message : 'Network error',
                0,
                'Network Error',
                fullUrl
            );
        }
    }

    /**
     * Build full URL from base URL and path.
     */
    private buildUrl(url: string): string {
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }
        return this._baseUrl + (url.startsWith('/') ? url : `/${url}`);
    }

    /**
     * Build headers for request.
     */
    private buildHeaders(body?: any): HeadersInit {
        const headers: Record<string, string> = { ...this._headers };

        // Auto-set Content-Type for JSON bodies
        if (
            body !== undefined &&
            typeof body === 'object' &&
            !headers['Content-Type']
        ) {
            headers['Content-Type'] = 'application/json';
        }

        return headers;
    }

    /**
     * Serialize request body.
     */
    private serializeBody(body: any): string | FormData {
        if (body instanceof FormData) {
            return body;
        }
        if (typeof body === 'object') {
            return JSON.stringify(body);
        }
        return String(body);
    }

    /**
     * Parse response based on Content-Type.
     */
    private async parseResponse<T>(response: Response): Promise<T> {
        const contentType = response.headers.get('Content-Type') || '';

        if (contentType.includes('application/json')) {
            return response.json();
        }

        if (contentType.includes('text/')) {
            return response.text() as unknown as T;
        }

        // Try JSON first, fallback to text
        try {
            return await response.json();
        } catch {
            return (await response.text()) as unknown as T;
        }
    }

    /**
     * Static method for quick GET requests.
     */
    public static async get<T = any>(url: string): Promise<TawtHttpResponse<T>> {
        return new TawtHttp().get<T>(url);
    }

    /**
     * Static method for quick POST requests.
     */
    public static async post<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return new TawtHttp().post<T>(url, body);
    }

    /**
     * Static method for quick PUT requests.
     */
    public static async put<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return new TawtHttp().put<T>(url, body);
    }

    /**
     * Static method for quick DELETE requests.
     */
    public static async delete<T = any>(
        url: string
    ): Promise<TawtHttpResponse<T>> {
        return new TawtHttp().delete<T>(url);
    }

    /**
     * Static method for quick PATCH requests.
     */
    public static async patch<T = any>(
        url: string,
        body?: any
    ): Promise<TawtHttpResponse<T>> {
        return new TawtHttp().patch<T>(url, body);
    }
}
