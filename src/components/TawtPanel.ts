import { TawtElement } from '../core';
import { TawtCSSClass, CssDisplay, CssFlexDirection } from '../css';
import { TagNames } from '../dom';
import { TawtImage } from './TawtImage';

export class TawtPanel extends TawtElement {
    constructor(
        cssClass?: TawtCSSClass,
        id?: string,
        direction: CssFlexDirection = CssFlexDirection.COLUMN
    ) {
        super(TagNames.DIV, cssClass, id);
        this.setDisplay(CssDisplay.FLEX);
        this.setFlexDirection(direction);
    }

    /**
     * Easy way to add an image.
     * @param source Either a URL string or a TawtImage instance.
     */
    public addImage(source: string | TawtImage): this {
        if (source instanceof TawtImage) {
            this.add(source);
            return this;
        }

        this.add(new TawtImage(source));
        return this;
    }
}
