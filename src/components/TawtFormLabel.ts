import { TawtElement } from '../core';
import { TagNames } from '../dom';
import { TawtCSSClass } from '../css';

/**
 * Represents a Form Label (<label>).
 *
 * DESIGN:
 * Designed to label form controls. Supports the `for` attribute via `setFor()`.
 */
export class TawtFormLabel extends TawtElement {
    /**
     * @param text The inner text of the label.
     * @param cssClass Optional style.
     * @param id Optional custom ID.
     */
    constructor(text?: string, cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.LABEL, cssClass, id);
        this.setText(text || '');
    }

    /**
     * Sets the 'for' attribute to associate this label with a form control.
     * @param targetId The ID of the target input element.
     */
    public setFor(targetId: string): this {
        this.setAttribute('for', targetId);
        return this;
    }
}
