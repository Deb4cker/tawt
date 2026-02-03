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
    CssTextAlign
} from 'tawt';

export const wrapperGlobalStyle = new TawtCSSClass('wrapper-global-style')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.ROW)
    .alignItems(CssAlign.CENTER)
    .justifyContent(CssJustify.CENTER)
    .width(100, CssMeasure.PERCENT)
    .gap(30)
    .flexWrap(CssFlexWrap.WRAP)
    .fontFamily('Inter');

export const cardStyle = new TawtCSSClass('demo-card')
    .backgroundColor(CssColors.WHITE)
    .padding(20, CssMeasure.PX)
    .borderRadius(12, CssMeasure.PX)
    .boxShadow('0 2px 10px rgba(0,0,0,0.05)')
    .flex('1')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.COLUMN)
    .gap(15, CssMeasure.PX);

export const inputStyle = new TawtCSSClass('demo-input')
    .padding(10, CssMeasure.PX)
    .border('1px solid #ddd')
    .borderRadius(6, CssMeasure.PX)
    .width(100, CssMeasure.PERCENT)
    .boxSizing(CssBoxSizing.BORDER_BOX);

export const headerIdStyle = new TawtCSSId('main-header')
    .backgroundColor('#2c3e50')
    .color(CssColors.WHITE)
    .padding(20, CssMeasure.PX)
    .textAlign(CssAlign.CENTER)
    .fontSize(24, CssMeasure.PX)
    .fontWeight(CssFontWeight.BOLD)
    .width(100, CssMeasure.PERCENT);

export const tableCellStyle = new TawtCSSClass('demo-table-cell')
    .padding(10, CssMeasure.PX)
    .border('1px solid #ddd')
    .textAlign(CssTextAlign.LEFT);

export const gridCellStyle = new TawtCSSClass('grid-cell-interactive')
    .padding(20, CssMeasure.PX)
    .borderRadius(8, CssMeasure.PX)
    .cursor(CssCursor.POINTER)
    .color('#333' as any)
    .fontWeight(CssFontWeight.BOLD)
    .boxShadow('0 4px 6px rgba(0,0,0,0.1)')
    .transition(transition(
        CssProperties.TRANSFORM,
        0.2,
        CssTimingFunction.EASE_OUT
    ));

export const magicBtnStyle = new TawtCSSId('magic-btn')
    .padding(15, CssMeasure.PX)
    .backgroundColor(CssColors.PURPLE)
    .color(CssColors.WHITE)
    .borderRadius(50, CssMeasure.PX)
    .textAlign(CssAlign.CENTER)
    .cursor(CssCursor.POINTER)
    .transition(transition(
        CssProperties.ALL,
        0.3,
        CssTimingFunction.EASE
    ));

export const demosPanelStyle = new TawtCSSClass('demos-panel')
    .fontFamily('Inter')
    .flex(CssFlexDirection.ROW, CssJustify.CENTER, CssAlign.START)
    .gap(30, CssMeasure.PX)
    .flexWrap(CssFlexWrap.WRAP)
    .width(100, CssMeasure.PERCENT);
