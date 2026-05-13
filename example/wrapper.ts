import { TawtPanel, TawtLabel, CssFontLoader, TawtElement } from 'tawt';

import {
    demosPanelStyle,
    headerIdStyle,
    wrapperGlobalStyle,
} from './styles.ts';

import { LoginForm } from './components/LoginForm.ts';
import { TableDemo } from './components/TableDemo.ts';
import { ComplexGridDemo } from './components/ComplexGridDemo.ts';
import { ListDemo } from './components/ListDemo.ts';
import { ImageDemo } from './components/ImageDemo.ts';
import { DynamicDemo } from './components/DynamicDemo.ts';
import { HttpDemo } from './components/HttpDemo.ts';
import { ButtonShapeDemo } from './components/ButtonShapeDemo.ts';

export class Wrapper extends TawtPanel {
    constructor() {
        super(wrapperGlobalStyle, 'app-wrapper');
    }

    protected init(): void {
        this.configureApp();
        this.compose();
    }

    private configureApp(): void {
        CssFontLoader.loadGoogleFont('Inter', [400, 700]);
        TawtElement.setAutoIdPattern((i: number) => `element-uid-${i}`);
    }

    private compose(): void {
        this.add(this.createHeader());
        this.add(this.createDemosPanel());
        this.add(new ComplexGridDemo());
    }

    private createHeader(): TawtLabel {
        return new TawtLabel('Tawt Library Showcase').applyCSSId(headerIdStyle);
    }

    private createDemosPanel(): TawtPanel {
        const demosPanel = new TawtPanel(demosPanelStyle, 'demos-panel');
        demosPanel
            .add(new LoginForm())
            .add(new TableDemo())
            .add(new ButtonShapeDemo())
            .add(new DynamicDemo())
            .add(new ListDemo())
            .add(new ImageDemo())
            .add(new HttpDemo());

        return demosPanel;
    }
}
