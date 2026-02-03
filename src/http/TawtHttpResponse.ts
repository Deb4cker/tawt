/**
 * Response wrapper for HTTP requests.
 */
export class TawtHttpResponse<T = any> {
    public readonly data: T;
    public readonly status: number;
    public readonly statusText: string;
    public readonly headers: Headers;
    public readonly ok: boolean;
    public readonly url: string;

    constructor(
        data: T,
        status: number,
        statusText: string,
        headers: Headers,
        ok: boolean,
        url: string
    ) {
        this.data = data;
        this.status = status;
        this.statusText = statusText;
        this.headers = headers;
        this.ok = ok;
        this.url = url;
    }

    /**
     * Parse response data as JSON.
     */
    public json<U = any>(): U {
        return this.data as unknown as U;
    }

    /**
     * Get response data as text.
     */
    public text(): string {
        return String(this.data);
    }

    /**
     * Check if response is successful (2xx).
     */
    public isSuccess(): boolean {
        return this.ok;
    }

    /**
     * Check if response is an error (4xx or 5xx).
     */
    public isError(): boolean {
        return !this.ok;
    }

    /**
     * Get a specific header value.
     */
    public getHeader(name: string): string | null {
        return this.headers.get(name);
    }

    /**
     * Check if response has a specific header.
     */
    public hasHeader(name: string): boolean {
        return this.headers.has(name);
    }
}
