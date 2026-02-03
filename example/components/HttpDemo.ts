import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtHttp,
    TawtHttpError,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssMeasure,
    CssFontWeight,
} from 'tawt';

/**
 * HTTP Demo Component
 * 
 * Demonstrates TawtHttp usage for making API requests.
 */
export class HttpDemo extends TawtPanel {
    private statusLabel!: TawtLabel;
    private resultLabel!: TawtLabel;

    constructor() {
        super(undefined, 'http-demo');
        this.init();
    }

    protected init(): void {
        this.setWidth(100, CssMeasure.PERCENT)
            .setFlex(CssFlexDirection.COLUMN, CssJustify.START, CssAlign.START)
            .setGap(20)
            .setPadding(20)
            .setBackground('#f9f9f9')
            .setBorderRadius(8);

        // Title
        const title = new TawtLabel('HTTP Client Demo')
            .setFontSize(24)
            .setFontWeight(CssFontWeight.BOLD)
            .setColor('#333');

        // Status label
        this.statusLabel = new TawtLabel('Ready')
            .setColor('#666')
            .setFontSize(14);

        // Result label
        this.resultLabel = new TawtLabel('')
            .setColor('#333')
            .setFontSize(12)
            .setWhiteSpace('pre-wrap');

        // Buttons
        const btnContainer = new TawtPanel()
            .setFlex(CssFlexDirection.ROW, CssJustify.START, CssAlign.CENTER)
            .setGap(10);

        const getBtn = new TawtButton('GET Request', () => this.testGet())
            .setPadding(10, 20, 10, 20)
            .setBackground('#007bff')
            .setColor('white')
            .setBorderRadius(4)
            .setCursor('pointer');

        const postBtn = new TawtButton('POST Request', () => this.testPost())
            .setPadding(10, 20, 10, 20)
            .setBackground('#28a745')
            .setColor('white')
            .setBorderRadius(4)
            .setCursor('pointer');

        const errorBtn = new TawtButton('Test Error', () => this.testError())
            .setPadding(10, 20, 10, 20)
            .setBackground('#dc3545')
            .setColor('white')
            .setBorderRadius(4)
            .setCursor('pointer');

        btnContainer.add(getBtn).add(postBtn).add(errorBtn);

        this.add(title)
            .add(this.statusLabel)
            .add(btnContainer)
            .add(this.resultLabel);
    }

    private async testGet(): Promise<void> {
        try {
            this.statusLabel.setText('Loading...');
            this.resultLabel.setText('');

            // Using JSONPlaceholder API for testing
            const response = await TawtHttp.get<any>(
                'https://jsonplaceholder.typicode.com/posts/1'
            );

            this.statusLabel.setText(`Success! Status: ${response.status}`);
            this.resultLabel.setText(
                JSON.stringify(response.data, null, 2)
            );
        } catch (error) {
            this.handleError(error);
        }
    }

    private async testPost(): Promise<void> {
        try {
            this.statusLabel.setText('Posting...');
            this.resultLabel.setText('');

            const api = new TawtHttp()
                .baseUrl('https://jsonplaceholder.typicode.com')
                .header('X-Custom-Header', 'demo-value');

            const response = await api.post<any>('/posts', {
                title: 'Test Post',
                body: 'This is a test from TawtHttp',
                userId: 1,
            });

            this.statusLabel.setText(`Success! Status: ${response.status}`);
            this.resultLabel.setText(
                JSON.stringify(response.data, null, 2)
            );
        } catch (error) {
            this.handleError(error);
        }
    }

    private async testError(): Promise<void> {
        try {
            this.statusLabel.setText('Testing error handling...');
            this.resultLabel.setText('');

            // This should return 404
            await TawtHttp.get('https://jsonplaceholder.typicode.com/posts/99999999');
        } catch (error) {
            this.handleError(error);
        }
    }

    private handleError(error: unknown): void {
        if (error instanceof TawtHttpError) {
            this.statusLabel.setText(
                `Error! Status: ${error.status} - ${error.statusText}`
            );
            this.resultLabel.setText(
                `URL: ${error.url}\nMessage: ${error.message}\n\nResponse:\n${JSON.stringify(error.response, null, 2)}`
            );
        } else {
            this.statusLabel.setText('Unknown Error');
            this.resultLabel.setText(
                error instanceof Error ? error.message : String(error)
            );
        }
    }
}
