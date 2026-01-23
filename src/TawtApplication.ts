import { TawtElement } from "./TawtElement";
import { TawtMainPanel } from "./Tawt";
import { MAIN, BODY } from "./TawtTagNames";
import { CssProperties } from "./TawtCSSProperties";

export class TawtApplication {
    public main: TawtMainPanel;

    constructor() {
        const body = $(BODY);
        body.empty();
        body.css(CssProperties.MARGIN, '0');
        body.css(CssProperties.PADDING, '0');
        body.css(CssProperties.WIDTH, '100vw');
        body.css(CssProperties.HEIGHT, '100vh');
        body.css(CssProperties.OVERFLOW, 'hidden');

        this.main = new TawtMainPanel()
        const mainPanel = $(MAIN);
        mainPanel.css(CssProperties.WIDTH, '100%');
        mainPanel.css(CssProperties.HEIGHT, '100%');

        const mainPanelElement = this.main.htmlElement;
        if (mainPanelElement) {
            mainPanelElement.id = "app";
            body.append(mainPanelElement);
        }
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
