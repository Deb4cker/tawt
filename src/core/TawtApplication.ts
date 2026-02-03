import { TawtElement } from './TawtElement';
import { TawtMainPanel } from '../components';
import { CssProperties, CssDisplay, CssFlexDirection } from '../css';
import { body } from '../dom';

/**
 * The main application entry point for Tawt.
 *
 * RESPONSIBILITY:
 * This class initializes the document body styles and sets up the root `TawtMainPanel`.
 * It acts as the container for all other Tawt components.
 */
export class TawtApplication {
    public main: TawtMainPanel;

    constructor() {
        const bodyElement = body();
        bodyElement.innerHTML = '';
        bodyElement.style.setProperty(CssProperties.MARGIN, '0');
        bodyElement.style.setProperty(CssProperties.PADDING, '0');
        bodyElement.style.setProperty(CssProperties.WIDTH, '100%');
        bodyElement.style.setProperty(CssProperties.MIN_HEIGHT, '100vh');
        bodyElement.style.setProperty(CssProperties.BACKGROUND_COLOR, 'white');

        this.main = new TawtMainPanel();

        // Attach the TawtMainPanel to the existing DOM.
        // TawtMainPanel encapsulates the main application container.
        const mainPanelElement = this.main.htmlElement;
        mainPanelElement.style.setProperty(CssProperties.WIDTH, '100%');
        mainPanelElement.style.setProperty(CssProperties.MIN_HEIGHT, '100vh');
        this.main.setDisplay(CssDisplay.FLEX);
        this.main.setFlexDirection(CssFlexDirection.COLUMN);
        mainPanelElement.id = 'app';
    }

    /**
     * Mounts the application to the DOM body.
     * This must be called to render the application.
     */
    public mount(): void {
        const bodyElement = body();
        // Append the main panel to the body, serving as the root of the Tawt application.
        bodyElement.appendChild(this.main.htmlElement);
    }

    public add(component: TawtElement) {
        this.main.add(component);
    }

    public getHtml(): string {
        return this.main.getHTML();
    }

    /**
     * Returns the pretty-printed HTML structure of the application.
     */
    public getFormattedHTML(): string {
        return this.main.getFormattedHTML();
    }

    public getMainPanel(): TawtMainPanel {
        return this.main;
    }
}
