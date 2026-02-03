import {
    TawtPanel,
    TawtLabel,
    TawtGrid,
    TawtCSSClass,
    TawtElement,
    TawtList,
    CssMeasure,
    CssFontWeight,
    CssCursor,
    CssProperties,
    CssTimingFunction,
    CssAlign,
    Mouse,
    transition,
} from 'tawt';
import { gridCellStyle } from '../styles.ts';

export class ComplexGridDemo extends TawtPanel {
    constructor() {
        super(undefined, 'complex-grid-container');
        this.setWidth(100, CssMeasure.PERCENT)
            .setHeight(100, CssMeasure.PERCENT)
            .setPadding('20px')
            .setBackground('#34495e');

        const complexTitle = new TawtLabel(
            'Full Layout with Grid',
            undefined,
            'lbl-complex-title'
        )
            .setColor('white')
            .setFontSize('20px')
            .setFontWeight(CssFontWeight.BOLD)
            .setMargin('0 0 20px 0');

        const layoutGrid = new TawtGrid();
        layoutGrid.setGap('10px');

        // Style for cells imported from styles.ts
        const cellStyle = gridCellStyle;

        const addHoverEffect = (element: TawtElement) => {
            element.on(Mouse.ENTER, (e: Event) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = 'translateY(-5px)';
                el.style.boxShadow = '0 10px 15px rgba(0,0,0,0.2)';
            });
            element.on(Mouse.LEAVE, (e: Event) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            });
        };

        // 1. Header Row
        const headerRow = layoutGrid.addRow();
        const headerCol = headerRow
            .addColumn()
            .applyCSSClass(cellStyle)
            .setBackground('#e74c3c');
        addHoverEffect(headerCol);
        headerCol.add(
            new TawtLabel('Header (100%)').setColor('white').setFontSize('18px')
        );

        // 2. Main Content Row (Sidebar + Content)
        const mainRow = layoutGrid.addRow();
        // Sidebar (1/4)
        const sidebarCol = mainRow
            .addColumn()
            .applyCSSClass(cellStyle)
            .setBackground('#f1c40f');
        sidebarCol.setWeight(1);
        addHoverEffect(sidebarCol);
        sidebarCol.add(new TawtLabel('Sidebar (25%)').setColor('#333'));
        sidebarCol.add(
            new TawtList(false).push('Menu 1').push('Menu 2').push('Menu 3')
        );

        // Content (3/4)
        const contentCol = mainRow
            .addColumn()
            .applyCSSClass(cellStyle)
            .setBackground('#ecf0f1');
        contentCol.setWeight(3);
        addHoverEffect(contentCol);
        contentCol.add(
            new TawtLabel('Main Content Area (75%)')
                .setColor('#2c3e50')
                .setFontSize('22px')
        );
        contentCol.add(
            new TawtLabel(
                'This column takes up 3x more space than the sidebar.'
            ).setMargin('10px 0')
        );

        const dummyImg = new TawtPanel()
            .setBackground('#bdc3c7')
            .setHeight('100px')
            .setWidth('100%')
            .setMargin('10px 0');
        dummyImg.add(
            new TawtLabel('Image Placeholder')
                .setPadding('40px')
                .setTextAlign(CssAlign.CENTER)
        );
        contentCol.add(dummyImg);

        // 3. Footer Row
        const footerRow = layoutGrid.addRow();
        const footerCol = footerRow
            .addColumn()
            .applyCSSClass(cellStyle)
            .setBackground('#95a5a6');
        addHoverEffect(footerCol);
        footerCol.add(new TawtLabel('Footer').setColor('white'));

        this.add(complexTitle).add(layoutGrid);
    }
}
