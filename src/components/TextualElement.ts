import { TawtElement } from '../core';
import { TawtCSSClass } from '../css';

export class TextualElement extends TawtElement {
    constructor(tagName: string, cssClass?: TawtCSSClass) {
        super(tagName, cssClass);
    }

    public getValue(): string {
        return (this._htmlElement as HTMLInputElement).value;
    }

    public setValue(value: string): this {
        (this._htmlElement as HTMLInputElement).value = value;
        return this;
    }

    public setPlaceholder(text: string): this {
        this._htmlElement.setAttribute('placeholder', text);
        return this;
    }
}
