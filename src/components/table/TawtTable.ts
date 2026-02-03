import { TawtElement } from '../../core/TawtElement';
import { TagNames } from '../../dom';
import { TawtCSSClass } from '../../css';
import { TawtTableRow } from './TawtTableRow.ts';
import { TawtTableCell } from './TawtTableCell.ts';

export class TawtTable extends TawtElement {
    private _rows: TawtTableRow[] = [];

    constructor(cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.TABLE, cssClass, id);
    }

    /**
     * Creates and adds a new row (TR) to the table.
     */
    public addRow(cssClass?: TawtCSSClass, id?: string): TawtTableRow {
        const row = new TawtTableRow(cssClass, id);
        this._rows.push(row);
        this.add(row);
        return row;
    }

    /**
     * Gets a specific cell using row and column indices.
     * @param rowIndex 0-based row index.
     * @param colIndex 0-based column index.
     */
    public getCell(
        rowIndex: number,
        colIndex: number
    ): TawtTableCell | undefined {
        const row = this._rows[rowIndex];
        if (!row) {
            return undefined;
        }
        return row.getCell(colIndex);
    }

    /**
     * Gets a specific row by index.
     */
    public getRow(index: number): TawtTableRow | undefined {
        return this._rows[index];
    }
}
