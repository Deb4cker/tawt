import { TawtPanel } from '../TawtPanel';
import { TawtCSSClass, CssFlexDirection, CssProperties } from '../../css';

export class TawtGridColumn extends TawtPanel {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        // Columns usually stack content vertically inside the cell
        super(cssClass, id, CssFlexDirection.COLUMN);

        // Default behavior: grow to fill available space evenly
        this.setCSS(CssProperties.FLEX, '1');
    }

    /**
     * Sets the flex weight of the column.
     * @param weight The flex grow value (e.g. 1, 2, 0.5)
     */
    public setWeight(weight: number): this {
        this.setCSS(CssProperties.FLEX, String(weight));
        return this;
    }
}
