import { TawtElement } from '../core/TawtElement';
import { TawtFormElement } from '../core/TawtFormElement';
import { Form } from '../core/Events';
import { TagNames } from '../dom';
import { TawtCSSClass } from '../css';

/**
 * Represents a logical form container.
 *
 * DESIGN:
 * Acts as a wrapper for `<form>`. It provides structured methods to add inputs (`TawtFormElement`)
 * and handles form submission logic (prevent default).
 *
 * USAGE:
 * ```typescript
 * const form = new TawtForm();
 * form.addField(usernameInput);
 * form.onSubmit(() => {
 *    // Access inputs directly: usernameInput.getValue()
 * });
 * ```
 */
export class TawtForm extends TawtElement {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.FORM, cssClass, id);
    }

    /**
     * Adds a form element (Input, Checkbox, etc.) to the form.
     * Use this method to clearly indicate that a component is a data entry field.
     */
    public addField(element: TawtFormElement): this {
        this.add(element);
        return this;
    }

    /**
     * Adds a generic TawtElement to the form (Label, Button, Panel, etc.).
     * Use this for layout and static interactions.
     */
    public addComponent(element: TawtElement): this {
        this.add(element);
        return this;
    }

    /**
     * Registers a submit handler, automatically preventing the default browser form submission (refresh).
     * @param handler The function to execute on submit.
     */
    public onSubmit(handler: (e: Event) => void): this {
        this.on(Form.SUBMIT, (e) => {
            e.preventDefault();
            handler(e);
        });
        return this;
    }
}
