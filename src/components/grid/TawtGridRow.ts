import { TawtPanel } from '../TawtPanel';
import { TawtCSSClass, CssFlexDirection, CssMeasure } from '../../css';
import { TawtGridColumn } from './TawtGridColumn.ts';

export class TawtGridRow extends TawtPanel {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        // Rows are horizontal
        super(cssClass, id, CssFlexDirection.ROW);
        this.setWidth(100, CssMeasure.PERCENT);
    }

    public addColumn(cssClass?: TawtCSSClass, id?: string): TawtGridColumn {
        const col = new TawtGridColumn(cssClass, id);
        this.add(col);
        return col;
    }
}
