import {
    TawtCSSClass,
    TawtCSSId,
    CssColors,
    CssDisplay,
    CssFlexDirection,
    CssBoxSizing,
    CssAlign,
    CssJustify,
    CssFlexWrap,
    CssCursor,
    CssFontWeight,
    CssProperties,
    CssTimingFunction,
    transition,
    CssMeasure,
    CssTextAlign,
} from 'tawt';

export const wrapperGlobalStyle = new TawtCSSClass('wrapper-global-style')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.COLUMN)
    .alignItems(CssAlign.CENTER)
    .width(100, CssMeasure.PERCENT)
    .fontFamily('Inter')
    .setCSS('min-height', '100vh')
    .setCSS('background-color', '#f8fafc')
    .setCSS('color', '#0f172a');

export const cardStyle = new TawtCSSClass('demo-card')
    .backgroundColor(CssColors.WHITE)
    .padding(32, CssMeasure.PX)
    .borderRadius(20, CssMeasure.PX)
    .boxShadow('0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.COLUMN)
    .gap(20, CssMeasure.PX)
    .setCSS('flex', '1 1 350px')
    .setCSS('max-width', '500px')
    .setCSS('border', '1px solid rgba(226, 232, 240, 0.5)')
    .setCSS('backdrop-filter', 'blur(10px)');

export const inputStyle = new TawtCSSClass('demo-input')
    .padding(12, CssMeasure.PX)
    .border('1px solid #cbd5e1')
    .borderRadius(8, CssMeasure.PX)
    .width(100, CssMeasure.PERCENT)
    .boxSizing(CssBoxSizing.BORDER_BOX)
    .setCSS('outline', 'none')
    .setCSS('transition', 'border-color 0.2s ease, box-shadow 0.2s ease')
    .setCSS('font-family', 'Inter')
    .setCSS('font-size', '14px');

export const headerIdStyle = new TawtCSSId('main-header')
    .color(CssColors.WHITE)
    .padding(40, CssMeasure.PX)
    .textAlign(CssAlign.CENTER)
    .fontSize(36, CssMeasure.PX)
    .fontWeight(CssFontWeight.BOLD)
    .width(100, CssMeasure.PERCENT)
    .setCSS('background', 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)')
    .setCSS('box-shadow', '0 4px 20px rgba(0, 0, 0, 0.1)')
    .setCSS('letter-spacing', '-0.02em');

export const tableCellStyle = new TawtCSSClass('demo-table-cell')
    .padding(12, CssMeasure.PX)
    .border('none')
    .setCSS('border-bottom', '1px solid #e2e8f0')
    .textAlign(CssTextAlign.LEFT)
    .setCSS('color', '#334155');

export const gridCellStyle = new TawtCSSClass('grid-cell-interactive')
    .padding(24, CssMeasure.PX)
    .borderRadius(16, CssMeasure.PX)
    .cursor(CssCursor.POINTER)
    .color('#333' as any)
    .fontWeight(CssFontWeight.BOLD)
    .boxShadow('0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)')
    .transition(
        transition(CssProperties.TRANSFORM, 0.2, CssTimingFunction.EASE_OUT)
    );

export const magicBtnStyle = new TawtCSSId('magic-btn')
    .padding(16, CssMeasure.PX)
    .backgroundColor('#8b5cf6' as any)
    .color(CssColors.WHITE)
    .borderRadius(50, CssMeasure.PX)
    .textAlign(CssAlign.CENTER)
    .cursor(CssCursor.POINTER)
    .fontWeight(CssFontWeight.BOLD)
    .setCSS('box-shadow', '0 10px 15px -3px rgba(139, 92, 246, 0.3)')
    .transition(transition(CssProperties.ALL, 0.3, CssTimingFunction.EASE));

export const demosPanelStyle = new TawtCSSClass('demos-panel')
    .fontFamily('Inter')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.ROW)
    .justifyContent(CssJustify.CENTER)
    .alignItems(CssAlign.START)
    .gap(40, CssMeasure.PX)
    .flexWrap(CssFlexWrap.WRAP)
    .width(100, CssMeasure.PERCENT)
    .padding(40, CssMeasure.PX)
    .setCSS('max-width', '1400px')
    .setCSS('box-sizing', 'border-box');
