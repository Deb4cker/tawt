import { TawtElement } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtLabel extends TawtElement {
    constructor(text?: string, cssClass?: TawtCSSClass) {
        super(TagNames.SPAN, cssClass);
        this.setText(text || '');
    }

    public setFor(id: string): this {
        this.setAttribute('for', id);
        return this;
    }
}
