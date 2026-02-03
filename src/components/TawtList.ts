import { TawtElement } from '../core';
import { TagNames } from '../dom';
import { TawtCSSClass } from '../css';

/**
 * Represents a List container (<ul> or <ol>).
 *
 * DESIGN:
 * Automatically wraps added content in `<li>` items.
 */
export class TawtList extends TawtElement {
    /**
     * @param ordered If true, renders an <ol> (numbered). Defaults to false (<ul> bullets).
     * @param cssClass Optional style.
     * @param id Optional custom ID.
     */
    constructor(
        ordered: boolean = false,
        cssClass?: TawtCSSClass,
        id?: string
    ) {
        super(ordered ? TagNames.OL : TagNames.UL, cssClass, id);
    }

    /**
     * Adds an item to the list.
     * The item is automatically wrapped in an <li> tag.
     *
     * @param content The content to add (String, TawtElement, or HTMLElement).
     */
    public push(content: string | TawtElement | HTMLElement): this {
        const li = document.createElement(TagNames.LI);
        this._htmlElement.appendChild(li);

        if (content instanceof TawtElement) {
            li.appendChild(content.htmlElement);
            return this;
        }

        if (content instanceof HTMLElement) {
            li.appendChild(content);
            return this;
        }

        li.textContent = String(content);
        return this;
    }

    /**
     * Alias for push.
     */
    public addItem(content: string | TawtElement | HTMLElement): this {
        return this.push(content);
    }
}
