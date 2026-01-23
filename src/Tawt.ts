import { Mouse } from './Events';
import { TawtElement, TawtMainPanel } from './TawtElement';
export { TawtMainPanel };
import { BUTTON, SPAN, INPUT, DIV } from './TawtTagNames';

export class TawtButton extends TawtElement {
    constructor(text?: string, onClick?: (e: any) => void) {
        super(BUTTON);
        this.setText(text || '');
        if (onClick) {
            this.onClick(onClick);
        }
    }

    public onClick(handler: (e: any) => void): this {
        this.on(Mouse.CLICK, handler);
        return this;
    }
}

export class TawtLabel extends TawtElement {
    constructor(text?: string) {
        super(SPAN);
        this.setText(text || '');
    }

    public setFor(id: string): this {
        this.setAttribute('for', id);
        return this;
    }
}

export class TawtTextField extends TawtElement {
    constructor(initialText?: string) {
        super(INPUT);
        this.setAttribute('type', 'text');
        this.setValue(initialText || '');
    }

    public getValue(): string {
        return this._jqueryElement.val() as string;
    }

    public setValue(value: string): this {
        this._jqueryElement.val(value);
        return this;
    }

    public setPlaceholder(text: string): this {
        this.setAttribute('placeholder', text);
        return this;
    }
}

export class TawtPanel extends TawtElement {
    constructor() {
        super(DIV);
    }
}
