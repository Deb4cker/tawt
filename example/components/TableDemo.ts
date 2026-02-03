import {
    TawtPanel,
    TawtLabel,
    TawtTable,
    TawtTableRow,
    CssFontWeight,
} from 'tawt';
import { cardStyle, tableCellStyle } from '../styles.ts';

export class TableDemo extends TawtPanel {
    constructor() {
        super(cardStyle, 'table-demo-panel');
        this.setWidth('350px');

        const tableTitle = new TawtLabel(
            'Data Table Demo',
            undefined,
            'lbl-table-title'
        ).setFontWeight(CssFontWeight.BOLD);

        const table = new TawtTable();
        table.setWidth('100%');
        table.setBorder('1px solid #ddd');
        table.setCSS('border-collapse', 'collapse');

        const thRow = table.addRow();
        thRow.setBackground('#f4f4f4');

        const addHeader = (row: TawtTableRow, text: string) => {
            row.addCell()
                .setText(text)
                .applyCSSClass(tableCellStyle)
                .setFontWeight(CssFontWeight.BOLD);
        };

        addHeader(thRow, 'ID');
        addHeader(thRow, 'Name');
        addHeader(thRow, 'Role');

        const addDataRow = (id: string, name: string, role: string) => {
            const row = table.addRow();
            row.addCell().setText(id).applyCSSClass(tableCellStyle);
            row.addCell().setText(name).applyCSSClass(tableCellStyle);
            row.addCell().setText(role).applyCSSClass(tableCellStyle);

            if (id === '1') {
                const cell = row.getCell(1); // 'Alice'
            }
        };

        addDataRow('1', 'Alice', 'Dev');
        addDataRow('2', 'Bob', 'PM');
        addDataRow('3', 'Charlie', 'Designer');

        this.add(tableTitle).add(table);
    }
}
