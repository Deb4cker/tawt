import { TawtElement } from '../core/TawtElement';
import { INPUT } from '../dom/TagNames';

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
