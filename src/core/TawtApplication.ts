import { TawtElement } from './TawtElement';
import { TawtMainPanel } from '../components/TawtMainPanel';
import { CssProperties } from '../css/CssProperties';
import { main, body } from '../dom/QueryElements';

export class TawtApplication {
    public main: TawtMainPanel;

    constructor() {
        const bodyElement = body();
        bodyElement.empty();
        bodyElement.css(CssProperties.MARGIN, '0');
        bodyElement.css(CssProperties.PADDING, '0');
        bodyElement.css(CssProperties.WIDTH, '100vw');
        bodyElement.css(CssProperties.HEIGHT, '100vh');
        bodyElement.css(CssProperties.OVERFLOW, 'hidden');

        this.main = new TawtMainPanel();
        const mainPanelElement = main();
        mainPanelElement.css(CssProperties.WIDTH, '100%');
        mainPanelElement.css(CssProperties.HEIGHT, '100%');

        mainPanelElement.attr('id', 'app');
        bodyElement.append(mainPanelElement);
    }

    public add(component: TawtElement) {
        this.main.add(component);
    }

    public getHtml(): string {
        return this.main.getHTML();
    }

    public getMainPanel(): TawtMainPanel {
        return this.main;
    }
}
