import { TawtElement } from '../core/TawtElement';
import { SPAN } from '../dom/TagNames';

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
