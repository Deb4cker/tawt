import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtCSSClass,
    CssColors,
    CssFlexDirection,
    CssAlign,
    CssJustify,
    CssCursor,
    CssMeasure,
    CssFontWeight,
} from 'tawt';

/**
 * Single Class Demo
 *
 * This example demonstrates how to define a single reusable CSS class
 * and apply it to multiple elements.
 */
export class SingleClassDemo extends TawtPanel {
    constructor() {
        super();
        this.init();
    }

    protected init(): void {
        this.setWidth(100, CssMeasure.PERCENT);
        this.setFlex(
            CssFlexDirection.COLUMN,
            CssJustify.CENTER,
            CssAlign.CENTER
        );
        this.setGap(20);
        this.setPadding(20);

        // 1. Define a Reusable Class
        // This resembles a CSS class in a stylesheet: .primary-btn { ... }
        const primaryBtnStyle = new TawtCSSClass('primary-btn');
        primaryBtnStyle
            .backgroundColor(CssColors.BLUE)
            .color(CssColors.WHITE)
            .padding(12, 24, 12, 24)
            .borderRadius(6)
            .cursor(CssCursor.POINTER)
            .fontWeight(CssFontWeight.BOLD)
            .fontSize(16);

        // 2. Apply it to multiple components
        const btn1 = new TawtButton('Button 1', () => alert('Clicked 1'));
        btn1.applyCSSClass(primaryBtnStyle);

        const btn2 = new TawtButton('Button 2', () => alert('Clicked 2'));
        // You can also pass it in the constructor if the component supports it,
        // but explicit application is clear.
        btn2.applyCSSClass(primaryBtnStyle);

        // 3. Add to panel
        const label = new TawtLabel('Reusable Class Example');
        label.setFontSize(20).setFontWeight(CssFontWeight.BOLD);

        this.add(label);
        this.add(btn1);
        this.add(btn2);
    }
}
