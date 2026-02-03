import {
    CssDisplay,
    CssBoxSizing,
    CssPosition,
    CssOverflow,
    CssFlexDirection,
    CssFlexWrap,
    CssJustify,
    CssAlign,
    CssTextAlign,
    CssFontWeight,
    CssTextDecoration,
    CssTextTransform,
    CssWhiteSpace,
    CssBorderStyle,
    CssCursor,
    CssColors,
    CssProperties,
} from './CssProperties';
import { TawtStyleRegistry } from './TawtStyleRegistry';

/**
 * Represents a set of CSS styles that can be applied to TawtElements.
 * 
 * ARCHITECTURE:
 * This class uses explicit private fields for each supported CSS property
 * and exposes them via standard TypeScript getters and setters.
 * 
 * Usage:
 * Instantiate this class, set properties directly (e.g. `style.color = 'red'`),
 * and pass it to a TawtElement constructor or `applyCSSClass` method.
 */
export class TawtCSSClass {
    private _display: CssDisplay | undefined;
    private _position: CssPosition | undefined;
    private _top: string | number | undefined;
    private _right: string | number | undefined;
    private _bottom: string | number | undefined;
    private _left: string | number | undefined;
    private _width: string | number | undefined;
    private _height: string | number | undefined;
    private _margin: string | number | undefined;
    private _padding: string | number | undefined;
    private _border: string | undefined;
    private _borderColor: string | undefined;
    private _borderStyle: CssBorderStyle | undefined;
    private _borderWidth: string | number | undefined;
    private _borderRadius: string | number | undefined;
    private _flex: string | number | undefined;
    private _flexDirection: CssFlexDirection | undefined;
    private _flexWrap: CssFlexWrap | undefined;
    private _justifyContent: CssJustify | undefined;
    private _alignItems: CssAlign | undefined;
    private _alignSelf: CssAlign | undefined;
    private _justifySelf: CssAlign | undefined;
    private _justifyItems: CssAlign | undefined;
    private _alignContent: CssAlign | undefined;
    private _flexGrow: string | number | undefined;
    private _flexShrink: string | number | undefined;
    private _flexBasis: string | number | undefined;
    private _order: string | number | undefined;
    private _color: CssColors | undefined;
    private _backgroundColor: CssColors | undefined;
    private _fontSize: string | number | undefined;
    private _fontWeight: CssFontWeight | undefined;
    private _fontFamily: string | undefined;
    private _textAlign: CssTextAlign | undefined;
    private _textDecoration: CssTextDecoration | undefined;
    private _textTransform: CssTextTransform | undefined;
    private _whiteSpace: CssWhiteSpace | undefined;
    private _cursor: CssCursor | undefined;
    private _gap: string | number | undefined;
    private _overflow: CssOverflow | undefined;

    private static _autoIdCounter = 0;
    private _className: string;

    public get className(): string {
        return this._className;
    }

    constructor(
        className?: string,
        // ... params ...
        display?: CssDisplay,
        boxSizing?: CssBoxSizing,
        position?: CssPosition,
        top?: string | number,
        right?: string | number,
        bottom?: string | number,
        left?: string | number,
        width?: string | number,
        height?: string | number,
        margin?: string | number,
        padding?: string | number,
        border?: string,
        borderColor?: string,
        borderStyle?: CssBorderStyle,
        borderWidth?: string | number,
        borderRadius?: string | number,
        flex?: string | number,
        flexDirection?: CssFlexDirection,
        flexWrap?: CssFlexWrap,
        justifyContent?: CssJustify,
        alignItems?: CssAlign,
        alignSelf?: CssAlign,
        justifySelf?: CssAlign,
        justifyItems?: CssAlign,
        alignContent?: CssAlign,
        flexGrow?: string | number,
        flexShrink?: string | number,
        flexBasis?: string | number,
        order?: string | number,
        color?: CssColors,
        backgroundColor?: CssColors,
        fontSize?: string | number,
        fontWeight?: CssFontWeight,
        fontFamily?: string,
        textAlign?: CssTextAlign,
        textDecoration?: CssTextDecoration,
        textTransform?: CssTextTransform,
        whiteSpace?: CssWhiteSpace,
        cursor?: CssCursor,
        gap?: string | number,
        overflow?: CssOverflow,
    ) {
        if (className) {
            this._className = className;
        } else {
            this._className = `tawt-cls-${TawtCSSClass._autoIdCounter++}`;
        }

        this._display = display;
        this._boxSizing = boxSizing;
        this._position = position;
        this._top = top;
        this._right = right;
        this._bottom = bottom;
        this._left = left;
        this._width = width;
        this._height = height;
        this._margin = margin;
        this._padding = padding;
        this._border = border;
        this._borderColor = borderColor;
        this._borderStyle = borderStyle;
        this._borderWidth = borderWidth;
        this._borderRadius = borderRadius;
        this._flex = flex;
        this._flexDirection = flexDirection;
        this._flexWrap = flexWrap;
        this._justifyContent = justifyContent;
        this._alignItems = alignItems;
        this._alignSelf = alignSelf;
        this._justifySelf = justifySelf;
        this._justifyItems = justifyItems;
        this._alignContent = alignContent;
        this._flexGrow = flexGrow;
        this._flexShrink = flexShrink;
        this._flexBasis = flexBasis;
        this._order = order;
        this._color = color;
        this._backgroundColor = backgroundColor;
        this._fontSize = fontSize;
        this._fontWeight = fontWeight;
        this._fontFamily = fontFamily;
        this._textAlign = textAlign;
        this._textDecoration = textDecoration;
        this._textTransform = textTransform;
        this._whiteSpace = whiteSpace;
        this._cursor = cursor;
        this._gap = gap;
        this._overflow = overflow;
        // Deprecated: Constructor injection removed in favor of lazy injection via ensureInjected()
        // which captures properties set after instantiation.
    }

    /**
     * Compiles the current properties into a CSS rule and injects it into the DOM
     * if it hasn't been injected already.
     */
    public ensureInjected(): void {
        if (!this._className) return;
        const props = this.getValidProperties();
        const rules = Object.entries(props)
            // Convert kebab-case property values if needed, though getValidProperties returns raw string/numbers.
            // We just map key: value.
            .map(([prop, val]) => `${prop}: ${val}`)
            .join('; ');

        if (rules) {
            TawtStyleRegistry.getInstance().inject(this._className, rules);
        } else {
            console.warn(`Tawt: No properties found for class .${this._className} during ensureInjected()`);
        }
    }

    // Display
    public set display(value: CssDisplay | undefined) {
        this._display = value;
    }
    public get display(): CssDisplay | undefined {
        return this._display;
    }

    // Box Sizing
    private _boxSizing: CssBoxSizing | undefined;
    public set boxSizing(value: CssBoxSizing | undefined) {
        this._boxSizing = value;
    }
    public get boxSizing(): CssBoxSizing | undefined {
        return this._boxSizing;
    }

    // Position
    public set position(value: CssPosition | undefined) {
        this._position = value;
    }
    public get position(): CssPosition | undefined {
        return this._position;
    }

    public set top(value: string | number | undefined) {
        this._top = value;
    }
    public get top(): string | number | undefined {
        return this._top;
    }

    public set right(value: string | number | undefined) {
        this._right = value;
    }
    public get right(): string | number | undefined {
        return this._right;
    }

    public set bottom(value: string | number | undefined) {
        this._bottom = value;
    }
    public get bottom(): string | number | undefined {
        return this._bottom;
    }

    public set left(value: string | number | undefined) {
        this._left = value;
    }
    public get left(): string | number | undefined {
        return this._left;
    }

    // Dimensions
    public set width(value: string | number | undefined) {
        this._width = value;
    }
    public get width(): string | number | undefined {
        return this._width;
    }

    public set height(value: string | number | undefined) {
        this._height = value;
    }
    public get height(): string | number | undefined {
        return this._height;
    }

    // Spacing
    public set margin(value: string | number | undefined) {
        this._margin = value;
    }
    public get margin(): string | number | undefined {
        return this._margin;
    }

    public set padding(value: string | number | undefined) {
        this._padding = value;
    }
    public get padding(): string | number | undefined {
        return this._padding;
    }

    public set gap(value: string | number | undefined) {
        this._gap = value;
    }
    public get gap(): string | number | undefined {
        return this._gap;
    }

    // Border
    public set border(value: string | undefined) {
        this._border = value;
    }
    public get border(): string | undefined {
        return this._border;
    }

    public set borderColor(value: string | undefined) {
        this._borderColor = value;
    }
    public get borderColor(): string | undefined {
        return this._borderColor;
    }

    public set borderStyle(value: CssBorderStyle | undefined) {
        this._borderStyle = value;
    }
    public get borderStyle(): CssBorderStyle | undefined {
        return this._borderStyle;
    }

    public set borderWidth(value: string | number | undefined) {
        this._borderWidth = value;
    }
    public get borderWidth(): string | number | undefined {
        return this._borderWidth;
    }

    public set borderRadius(value: string | number | undefined) {
        this._borderRadius = value;
    }
    public get borderRadius(): string | number | undefined {
        return this._borderRadius;
    }

    // Flexbox
    public set flex(value: string | number | undefined) {
        this._flex = value;
    }
    public get flex(): string | number | undefined {
        return this._flex;
    }

    public set flexDirection(value: CssFlexDirection | undefined) {
        this._flexDirection = value;
    }
    public get flexDirection(): CssFlexDirection | undefined {
        return this._flexDirection;
    }

    public set flexWrap(value: CssFlexWrap | undefined) {
        this._flexWrap = value;
    }
    public get flexWrap(): CssFlexWrap | undefined {
        return this._flexWrap;
    }

    // Alignment & Justification
    public set justifyContent(value: CssJustify | undefined) {
        this._justifyContent = value;
    }
    public get justifyContent(): CssJustify | undefined {
        return this._justifyContent;
    }

    public set alignItems(value: CssAlign | undefined) {
        this._alignItems = value;
    }
    public get alignItems(): CssAlign | undefined {
        return this._alignItems;
    }

    public set alignSelf(value: CssAlign | undefined) {
        this._alignSelf = value;
    }
    public get alignSelf(): CssAlign | undefined {
        return this._alignSelf;
    }

    public set justifySelf(value: CssAlign | undefined) {
        this._justifySelf = value;
    }
    public get justifySelf(): CssAlign | undefined {
        return this._justifySelf;
    }

    public set justifyItems(value: CssAlign | undefined) {
        this._justifyItems = value;
    }
    public get justifyItems(): CssAlign | undefined {
        return this._justifyItems;
    }

    public set alignContent(value: CssAlign | undefined) {
        this._alignContent = value;
    }
    public get alignContent(): CssAlign | undefined {
        return this._alignContent;
    }

    public set flexGrow(value: string | number | undefined) {
        this._flexGrow = value;
    }
    public get flexGrow(): string | number | undefined {
        return this._flexGrow;
    }

    public set flexShrink(value: string | number | undefined) {
        this._flexShrink = value;
    }
    public get flexShrink(): string | number | undefined {
        return this._flexShrink;
    }

    public set flexBasis(value: string | number | undefined) {
        this._flexBasis = value;
    }
    public get flexBasis(): string | number | undefined {
        return this._flexBasis;
    }

    public set order(value: string | number | undefined) {
        this._order = value;
    }
    public get order(): string | number | undefined {
        return this._order;
    }

    // Typography
    public set color(value: CssColors | undefined) {
        this._color = value;
    }
    public get color(): CssColors | undefined {
        return this._color;
    }

    public set backgroundColor(value: CssColors | undefined) {
        this._backgroundColor = value;
    }
    public get backgroundColor(): CssColors | undefined {
        return this._backgroundColor;
    }

    public set fontSize(value: string | number | undefined) {
        this._fontSize = value;
    }
    public get fontSize(): string | number | undefined {
        return this._fontSize;
    }

    public set fontWeight(value: CssFontWeight | undefined) {
        this._fontWeight = value;
    }
    public get fontWeight(): CssFontWeight | undefined {
        return this._fontWeight;
    }

    public set fontFamily(value: string | undefined) {
        this._fontFamily = value;
    }
    public get fontFamily(): string | undefined {
        return this._fontFamily;
    }

    public set textAlign(value: CssTextAlign | undefined) {
        this._textAlign = value;
    }
    public get textAlign(): CssTextAlign | undefined {
        return this._textAlign;
    }

    public set textDecoration(value: CssTextDecoration | undefined) {
        this._textDecoration = value;
    }
    public get textDecoration(): CssTextDecoration | undefined {
        return this._textDecoration;
    }

    public set textTransform(value: CssTextTransform | undefined) {
        this._textTransform = value;
    }
    public get textTransform(): CssTextTransform | undefined {
        return this._textTransform;
    }

    public set whiteSpace(value: CssWhiteSpace | undefined) {
        this._whiteSpace = value;
    }
    public get whiteSpace(): CssWhiteSpace | undefined {
        return this._whiteSpace;
    }

    // Misc
    public set cursor(value: CssCursor | undefined) {
        this._cursor = value;
    }
    public get cursor(): CssCursor | undefined {
        return this._cursor;
    }

    public set overflow(value: CssOverflow | undefined) {
        this._overflow = value;
    }
    public get overflow(): CssOverflow | undefined {
        return this._overflow;
    }

    /**
     * Returns a plain object with only the properties that have been set.
     * 
     * INTERNAL USAGE:
     * This method is used by `TawtElement.applyCSSClass` to iterate over defined styles
     * and apply them to the DOM element using `style.setProperty`.
     * 
     * @returns A Record mapping CSS property names (kebab-case) to their values.
     */
    public getValidProperties(): Record<string, string | number> {
        const props: Record<string, string | number> = {};

        // Map private fields to CSS property names (kebab-case)
        if (this._display !== undefined) props[CssProperties.DISPLAY] = this._display;
        if (this._boxSizing !== undefined) props[CssProperties.BOX_SIZING] = this._boxSizing;
        if (this._position !== undefined) props[CssProperties.POSITION] = this._position;
        if (this._top !== undefined) props[CssProperties.TOP] = this._top;
        if (this._right !== undefined) props[CssProperties.RIGHT] = this._right;
        if (this._bottom !== undefined) props[CssProperties.BOTTOM] = this._bottom;
        if (this._left !== undefined) props[CssProperties.LEFT] = this._left;
        if (this._width !== undefined) props[CssProperties.WIDTH] = this._width;
        if (this._height !== undefined) props[CssProperties.HEIGHT] = this._height;
        if (this._margin !== undefined) props[CssProperties.MARGIN] = this._margin;
        if (this._padding !== undefined) props[CssProperties.PADDING] = this._padding;
        if (this._border !== undefined) props[CssProperties.BORDER] = this._border;
        if (this._borderColor !== undefined) props[CssProperties.BORDER_COLOR] = this._borderColor;
        if (this._borderStyle !== undefined) props[CssProperties.BORDER_STYLE] = this._borderStyle;
        if (this._borderWidth !== undefined) props[CssProperties.BORDER_WIDTH] = this._borderWidth;
        if (this._borderRadius !== undefined) props[CssProperties.BORDER_RADIUS] = this._borderRadius;
        if (this._flex !== undefined) props[CssProperties.FLEX] = this._flex;
        if (this._flexDirection !== undefined) props[CssProperties.FLEX_DIRECTION] = this._flexDirection;
        if (this._flexWrap !== undefined) props[CssProperties.FLEX_WRAP] = this._flexWrap;
        if (this._justifyContent !== undefined) props[CssProperties.JUSTIFY_CONTENT] = this._justifyContent;
        if (this._alignItems !== undefined) props[CssProperties.ALIGN_ITEMS] = this._alignItems;
        if (this._alignSelf !== undefined) props[CssProperties.ALIGN_SELF] = this._alignSelf;
        if (this._justifySelf !== undefined) props[CssProperties.JUSTIFY_SELF] = this._justifySelf;
        if (this._justifyItems !== undefined) props[CssProperties.JUSTIFY_ITEMS] = this._justifyItems;
        if (this._alignContent !== undefined) props[CssProperties.ALIGN_CONTENT] = this._alignContent;
        if (this._flexGrow !== undefined) props[CssProperties.FLEX_GROW] = this._flexGrow;
        if (this._flexShrink !== undefined) props[CssProperties.FLEX_SHRINK] = this._flexShrink;
        if (this._flexBasis !== undefined) props[CssProperties.FLEX_BASIS] = this._flexBasis;
        if (this._order !== undefined) props[CssProperties.ORDER] = this._order;
        if (this._color !== undefined) props[CssProperties.COLOR] = this._color;
        if (this._backgroundColor !== undefined) props[CssProperties.BACKGROUND_COLOR] = this._backgroundColor;
        if (this._fontSize !== undefined) props[CssProperties.FONT_SIZE] = this._fontSize;
        if (this._fontWeight !== undefined) props[CssProperties.FONT_WEIGHT] = this._fontWeight;
        if (this._fontFamily !== undefined) props[CssProperties.FONT_FAMILY] = this._fontFamily;
        if (this._textAlign !== undefined) props[CssProperties.TEXT_ALIGN] = this._textAlign;
        if (this._textDecoration !== undefined) props[CssProperties.TEXT_DECORATION] = this._textDecoration;
        if (this._textTransform !== undefined) props[CssProperties.TEXT_TRANSFORM] = this._textTransform;
        if (this._whiteSpace !== undefined) props[CssProperties.WHITE_SPACE] = this._whiteSpace;
        if (this._cursor !== undefined) props[CssProperties.CURSOR] = this._cursor;
        if (this._gap !== undefined) props[CssProperties.GAP] = this._gap;
        if (this._overflow !== undefined) props[CssProperties.OVERFLOW] = this._overflow;

        return props;
    }
}
