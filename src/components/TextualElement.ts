import { TawtElement } from '../core/TawtElement';

export class TextualElement extends TawtElement {
    constructor(tagName: string) {
        super(tagName);
    }

    public getValue(): string {
        return this.jqueryElement.val() as string;
    }

    public setValue(value: string): this {
        this.jqueryElement.val(value);
        return this;
    }

    public setPlaceholder(text: string): this {
        this.jqueryElement.attr('placeholder', text);
        return this;
    }
}
