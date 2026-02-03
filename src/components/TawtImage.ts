import { TawtElement } from '../core';
import { TagNames } from '../dom';
import { TawtCSSClass } from '../css';

export class TawtImage extends TawtElement {
    constructor(
        src?: string,
        alt?: string,
        cssClass?: TawtCSSClass,
        id?: string
    ) {
        super(TagNames.IMG, cssClass, id);
        if (src) this.setSrc(src);
        if (alt) this.setAlt(alt);
    }

    public setSrc(url: string): this {
        this.setAttribute('src', url);
        return this;
    }

    public setAlt(text: string): this {
        this.setAttribute('alt', text);
        return this;
    }
}
