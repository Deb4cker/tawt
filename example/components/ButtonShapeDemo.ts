import type { IButtonShape } from 'tawt';
import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    RoundedButton,
    PillButton,
    SquareButton,
    CircleButton,
    PillShape,
    SquareShape,
    CssFlexDirection,
    CssAlign,
} from 'tawt';

import { cardStyle } from '../styles.ts';

/**
 * Custom shape demo — diamond clip-path.
 * This shows how any user can implement IButtonShape.
 */
class DiamondShape implements IButtonShape {
    apply(button: TawtButton): void {
        button
            .setBorderRadius(0)
            .setCSS('clip-path', 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)')
            .setSize(80, 80)
            .setPadding(0)
            .setCSS('display', 'flex')
            .setJustifyContent('center')
            .setAlignItems('center');
    }
}

export class ButtonShapeDemo extends TawtPanel {
    constructor() {
        super(cardStyle, 'btn-shape-demo-panel');
    }

    protected init(): void {
        this.add(
            new TawtLabel('Button Shapes Demo')
                .setFontSize(20)
                .setFontWeight('bold')
                .setColor('#0f172a')
        );

        // ── Specialized subclasses ──────────────────────────────────────────
        this.add(
            new TawtLabel('Specialized Classes')
                .setFontSize(13)
                .setFontWeight('600')
                .setColor('#64748b')
                .setCSS('text-transform', 'uppercase')
                .setCSS('letter-spacing', '0.08em')
        );

        const classRow = new TawtPanel()
            .setFlex(CssFlexDirection.ROW)
            .setAlignItems(CssAlign.CENTER)
            .setGap(12)
            .setCSS('flex-wrap', 'wrap');

        classRow.add(new RoundedButton('Rounded', () => alert('Rounded!')));
        classRow.add(new PillButton('Pill', () => alert('Pill!')));
        classRow.add(new SquareButton('Square', () => alert('Square!')));
        this.add(classRow);

        // ── Fluent API / setShape ───────────────────────────────────────────
        this.add(
            new TawtLabel('Fluent API (.setShape)')
                .setFontSize(13)
                .setFontWeight('600')
                .setColor('#64748b')
                .setCSS('text-transform', 'uppercase')
                .setCSS('letter-spacing', '0.08em')
                .setMargin('8px 0 0 0')
        );

        const fluentRow = new TawtPanel()
            .setFlex(CssFlexDirection.ROW)
            .setAlignItems(CssAlign.CENTER)
            .setGap(12)
            .setCSS('flex-wrap', 'wrap');

        fluentRow.add(
            new TawtButton('Fluent Pill')
                .setShape(new PillShape())
                .setBackground('#10b981')
                .setColor('white')
        );
        fluentRow.add(
            new TawtButton('Fluent Square')
                .setShape(new SquareShape())
                .setBackground('#3b82f6')
                .setColor('white')
        );
        this.add(fluentRow);

        // ── Circle buttons ──────────────────────────────────────────────────
        this.add(
            new TawtLabel('Circle Buttons')
                .setFontSize(13)
                .setFontWeight('600')
                .setColor('#64748b')
                .setCSS('text-transform', 'uppercase')
                .setCSS('letter-spacing', '0.08em')
                .setMargin('8px 0 0 0')
        );

        const circleRow = new TawtPanel()
            .setFlex(CssFlexDirection.ROW)
            .setGap(12)
            .setAlignItems(CssAlign.CENTER);

        circleRow.add(
            new CircleButton('+', () => console.log('Add'))
                .setSize(48, 48)
                .setFontSize(22)
                .setBackground('#e11d48')
                .setColor('white')
        );
        circleRow.add(
            new CircleButton('?', () => console.log('Help'))
                .setSize(40, 40)
                .setBackground('#475569')
                .setColor('white')
        );
        this.add(circleRow);

        // ── Custom IButtonShape ─────────────────────────────────────────────
        this.add(
            new TawtLabel('Custom Shape (IButtonShape)')
                .setFontSize(13)
                .setFontWeight('600')
                .setColor('#64748b')
                .setCSS('text-transform', 'uppercase')
                .setCSS('letter-spacing', '0.08em')
                .setMargin('8px 0 0 0')
        );

        const customRow = new TawtPanel()
            .setFlex(CssFlexDirection.ROW)
            .setGap(12)
            .setAlignItems(CssAlign.CENTER);

        customRow.add(
            new TawtButton('◆', () => alert('Custom Diamond shape!'))
                .setShape(new DiamondShape())
                .setBackground('#8b5cf6')
                .setColor('white')
                .setFontSize(20)
        );
        this.add(customRow);
    }
}
