import { Mouse } from '../core/Events';
import { TawtElement } from '../core/TawtElement';
import { BUTTON } from '../dom/TagNames';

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
