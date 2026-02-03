import { Mouse, TawtElement } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtButton extends TawtElement {
    constructor(
        text?: string,
        onClick?: (e: any) => void,
        cssClass?: TawtCSSClass,
        id?: string
    ) {
        super(TagNames.BUTTON, cssClass, id);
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
