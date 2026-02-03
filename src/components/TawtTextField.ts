import { TawtElement } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtTextField extends TawtElement {
    constructor(initialText?: string, cssClass?: TawtCSSClass) {
        super(TagNames.INPUT, cssClass);
        this.setAttribute('type', 'text');
        this.setValue(initialText || '');
    }

    public getValue(): string {
        return (this._htmlElement as HTMLInputElement).value;
    }

    public setValue(value: string): this {
        (this._htmlElement as HTMLInputElement).value = value;
        return this;
    }

    public setPlaceholder(text: string): this {
        this.setAttribute('placeholder', text);
        return this;
    }
}
