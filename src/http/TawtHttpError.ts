/**
 * Custom error class for HTTP requests.
 */
export class TawtHttpError extends Error {
    public readonly status: number;
    public readonly statusText: string;
    public readonly url: string;
    public readonly response?: any;

    constructor(
        message: string,
        status: number,
        statusText: string,
        url: string,
        response?: any
    ) {
        super(message);
        this.name = 'TawtHttpError';
        this.status = status;
        this.statusText = statusText;
        this.url = url;
        this.response = response;
    }

    /**
     * Check if error is a client error (4xx).
     */
    public isClientError(): boolean {
        return this.status >= 400 && this.status < 500;
    }

    /**
     * Check if error is a server error (5xx).
     */
    public isServerError(): boolean {
        return this.status >= 500;
    }

    /**
     * Check if error is a network error.
     */
    public isNetworkError(): boolean {
        return this.status === 0;
    }
}
