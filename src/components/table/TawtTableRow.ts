import { TawtElement } from '../../core/TawtElement';
import { TagNames } from '../../dom';
import { TawtCSSClass } from '../../css';
import { TawtTableCell } from './TawtTableCell.ts';

export class TawtTableRow extends TawtElement {
    private _cells: TawtTableCell[] = [];

    constructor(cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.TR, cssClass, id);
    }

    /**
     * Creates and adds a new cell (TD) to this row.
     */
    public addCell(cssClass?: TawtCSSClass, id?: string): TawtTableCell {
        const cell = new TawtTableCell(cssClass, id);
        this._cells.push(cell);
        this.add(cell);
        return cell;
    }

    /**
     * Adds an existing TawtTableCell to this row.
     */
    public push(cell: TawtTableCell): this {
        this._cells.push(cell);
        this.add(cell);
        return this;
    }

    /**
     * Gets a cell by its index.
     * @param index The 0-based index of the cell.
     */
    public getCell(index: number): TawtTableCell | undefined {
        return this._cells[index];
    }
}
