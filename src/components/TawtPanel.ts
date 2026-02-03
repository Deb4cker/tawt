import { TawtElement } from '../core';
import {
    TawtCSSClass,
    CssDisplay,
    CssFlexDirection,
    CssProperties,
} from '../css';
import { TagNames } from '../dom';
import { TawtImage } from './TawtImage';

export class TawtPanel extends TawtElement {
    constructor(
        cssClass?: TawtCSSClass,
        id?: string,
        direction?: CssFlexDirection
    ) {
        super(TagNames.DIV, cssClass, id);
        this.setDisplay(CssDisplay.FLEX);

        if (direction) {
            this.setFlexDirection(direction);
        } else if (
            !cssClass ||
            !cssClass.getProperty(CssProperties.FLEX_DIRECTION)
        ) {
            this.setFlexDirection(CssFlexDirection.ROW);
        }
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
