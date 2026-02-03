import { TawtElement } from './TawtElement';
import { TawtCSSClass } from '../css';

/**
 * Abstract class representing an element that collects user input within a form.
 *
 * DESIGN:
 * This acts as the base for all input components (TextField, Checkbox, etc).
 * It enforces a contract that ensures these elements can effectively interact
 * within a `TawtForm`.
 */
export abstract class TawtFormElement extends TawtElement {
    constructor(tagName: string, cssClass?: TawtCSSClass, id?: string) {
        super(tagName, cssClass, id);
        // Ensure name attribute exists for accessibility and form data
        if (!this.getAttribute('name')) {
            this.setAttribute('name', this.getId());
        }
    }

    /**
     * Retrieves the current value of the form element.
     */
    public abstract getValue(): any;

    /**
     * Sets the value of the form element.
     */
    public abstract setValue(value: any): this;
}
