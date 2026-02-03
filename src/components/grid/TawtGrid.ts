import { TawtPanel } from '../TawtPanel';
import { TawtCSSClass, CssFlexDirection, CssMeasure } from '../../css';
import { TawtGridRow } from './TawtGridRow.ts';

export class TawtGrid extends TawtPanel {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        // TawtGrid is a stack of rows, so it uses COLUMN direction (default in TawtPanel now)
        super(cssClass, id, CssFlexDirection.COLUMN);
        this.setWidth(100, CssMeasure.PERCENT);
    }

    public addRow(cssClass?: TawtCSSClass, id?: string): TawtGridRow {
        const row = new TawtGridRow(cssClass, id);
        this.add(row);
        return row;
    }
}
