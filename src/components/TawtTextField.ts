import { TawtFormElement } from '../core/TawtFormElement';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtTextField extends TawtFormElement {
    constructor(initialText?: string, cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.INPUT, cssClass, id);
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
