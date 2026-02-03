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

/**
 * Abstract base class containing all CSS properties.
 * Shared between TawtCSSClass (for classes) and TawtCSSId (for IDs).
 */
export abstract class TawtBaseCSS {
    protected _properties: Map<string, string | number> = new Map();

    /**
     * Ensures the styles are injected into the DOM.
     * Must be implemented by subclasses.
     */
    public abstract ensureInjected(): void;

    /**
     * Returns a plain object with only the properties that have been set.
     */
    public getValidProperties(): Record<string, string | number> {
        const props: Record<string, string | number> = {};
        for (const [key, value] of this._properties.entries()) {
            props[key] = value;
        }
        return props;
    }

    /**
     * Hook to notify subclasses when a property changes.
     * Can be overridden to implement dirty checking or other logic.
     */
    protected onPropertyChange(
        _property: string,
        _value: string | number | undefined
    ): void {
        // Default no-op
    }

    /**
     * Internal helper to set properties. Not exposed publicly.
     */
    private setProperty(property: string, value: string | number | undefined) {
        if (value === undefined || value === null) {
            this._properties.delete(property);
            return;
        }
        this._properties.set(property, value);
        this.onPropertyChange(property, value);
    }

    private getProperty(property: string): string | number | undefined {
        return this._properties.get(property);
    }

    // =========================================================================
    // Layout
    // =========================================================================
    public set all(v: string | undefined) {
        this.setProperty(CssProperties.ALL, v);
    }
    public get all() {
        return this.getProperty(CssProperties.ALL) as string;
    }

    public set display(v: CssDisplay | undefined) {
        this.setProperty(CssProperties.DISPLAY, v);
    }
    public get display() {
        return this.getProperty(CssProperties.DISPLAY) as CssDisplay;
    }

    public set position(v: CssPosition | undefined) {
        this.setProperty(CssProperties.POSITION, v);
    }
    public get position() {
        return this.getProperty(CssProperties.POSITION) as CssPosition;
    }

    public set top(v: string | number | undefined) {
        this.setProperty(CssProperties.TOP, v);
    }
    public get top() {
        return this.getProperty(CssProperties.TOP);
    }

    public set right(v: string | number | undefined) {
        this.setProperty(CssProperties.RIGHT, v);
    }
    public get right() {
        return this.getProperty(CssProperties.RIGHT);
    }

    public set bottom(v: string | number | undefined) {
        this.setProperty(CssProperties.BOTTOM, v);
    }
    public get bottom() {
        return this.getProperty(CssProperties.BOTTOM);
    }

    public set left(v: string | number | undefined) {
        this.setProperty(CssProperties.LEFT, v);
    }
    public get left() {
        return this.getProperty(CssProperties.LEFT);
    }

    public set zIndex(v: string | number | undefined) {
        this.setProperty(CssProperties.Z_INDEX, v);
    }
    public get zIndex() {
        return this.getProperty(CssProperties.Z_INDEX);
    }

    public set float(v: string | undefined) {
        this.setProperty(CssProperties.FLOAT, v);
    }
    public get float() {
        return this.getProperty(CssProperties.FLOAT) as string;
    }

    public set clear(v: string | undefined) {
        this.setProperty(CssProperties.CLEAR, v);
    }
    public get clear() {
        return this.getProperty(CssProperties.CLEAR) as string;
    }

    public set visibility(v: string | undefined) {
        this.setProperty(CssProperties.VISIBILITY, v);
    }
    public get visibility() {
        return this.getProperty(CssProperties.VISIBILITY) as string;
    }

    public set overflow(v: CssOverflow | undefined) {
        this.setProperty(CssProperties.OVERFLOW, v);
    }
    public get overflow() {
        return this.getProperty(CssProperties.OVERFLOW) as CssOverflow;
    }

    public set overflowX(v: CssOverflow | undefined) {
        this.setProperty(CssProperties.OVERFLOW_X, v);
    }
    public get overflowX() {
        return this.getProperty(CssProperties.OVERFLOW_X) as CssOverflow;
    }

    public set overflowY(v: CssOverflow | undefined) {
        this.setProperty(CssProperties.OVERFLOW_Y, v);
    }
    public get overflowY() {
        return this.getProperty(CssProperties.OVERFLOW_Y) as CssOverflow;
    }

    public set clip(v: string | undefined) {
        this.setProperty(CssProperties.CLIP, v);
    }
    public get clip() {
        return this.getProperty(CssProperties.CLIP) as string;
    }

    public set clipPath(v: string | undefined) {
        this.setProperty(CssProperties.CLIP_PATH, v);
    }
    public get clipPath() {
        return this.getProperty(CssProperties.CLIP_PATH) as string;
    }

    // =========================================================================
    // Box Model
    // =========================================================================
    public set width(v: string | number | undefined) {
        this.setProperty(CssProperties.WIDTH, v);
    }
    public get width() {
        return this.getProperty(CssProperties.WIDTH);
    }

    public set height(v: string | number | undefined) {
        this.setProperty(CssProperties.HEIGHT, v);
    }
    public get height() {
        return this.getProperty(CssProperties.HEIGHT);
    }

    public set minWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.MIN_WIDTH, v);
    }
    public get minWidth() {
        return this.getProperty(CssProperties.MIN_WIDTH);
    }

    public set minHeight(v: string | number | undefined) {
        this.setProperty(CssProperties.MIN_HEIGHT, v);
    }
    public get minHeight() {
        return this.getProperty(CssProperties.MIN_HEIGHT);
    }

    public set maxWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.MAX_WIDTH, v);
    }
    public get maxWidth() {
        return this.getProperty(CssProperties.MAX_WIDTH);
    }

    public set maxHeight(v: string | number | undefined) {
        this.setProperty(CssProperties.MAX_HEIGHT, v);
    }
    public get maxHeight() {
        return this.getProperty(CssProperties.MAX_HEIGHT);
    }

    public set margin(v: string | number | undefined) {
        this.setProperty(CssProperties.MARGIN, v);
    }
    public get margin() {
        return this.getProperty(CssProperties.MARGIN);
    }

    public set marginTop(v: string | number | undefined) {
        this.setProperty(CssProperties.MARGIN_TOP, v);
    }
    public get marginTop() {
        return this.getProperty(CssProperties.MARGIN_TOP);
    }

    public set marginRight(v: string | number | undefined) {
        this.setProperty(CssProperties.MARGIN_RIGHT, v);
    }
    public get marginRight() {
        return this.getProperty(CssProperties.MARGIN_RIGHT);
    }

    public set marginBottom(v: string | number | undefined) {
        this.setProperty(CssProperties.MARGIN_BOTTOM, v);
    }
    public get marginBottom() {
        return this.getProperty(CssProperties.MARGIN_BOTTOM);
    }

    public set marginLeft(v: string | number | undefined) {
        this.setProperty(CssProperties.MARGIN_LEFT, v);
    }
    public get marginLeft() {
        return this.getProperty(CssProperties.MARGIN_LEFT);
    }

    public set padding(v: string | number | undefined) {
        this.setProperty(CssProperties.PADDING, v);
    }
    public get padding() {
        return this.getProperty(CssProperties.PADDING);
    }

    public set paddingTop(v: string | number | undefined) {
        this.setProperty(CssProperties.PADDING_TOP, v);
    }
    public get paddingTop() {
        return this.getProperty(CssProperties.PADDING_TOP);
    }

    public set paddingRight(v: string | number | undefined) {
        this.setProperty(CssProperties.PADDING_RIGHT, v);
    }
    public get paddingRight() {
        return this.getProperty(CssProperties.PADDING_RIGHT);
    }

    public set paddingBottom(v: string | number | undefined) {
        this.setProperty(CssProperties.PADDING_BOTTOM, v);
    }
    public get paddingBottom() {
        return this.getProperty(CssProperties.PADDING_BOTTOM);
    }

    public set paddingLeft(v: string | number | undefined) {
        this.setProperty(CssProperties.PADDING_LEFT, v);
    }
    public get paddingLeft() {
        return this.getProperty(CssProperties.PADDING_LEFT);
    }

    public set boxSizing(v: CssBoxSizing | undefined) {
        this.setProperty(CssProperties.BOX_SIZING, v);
    }
    public get boxSizing() {
        return this.getProperty(CssProperties.BOX_SIZING) as CssBoxSizing;
    }

    public set boxShadow(v: string | undefined) {
        this.setProperty(CssProperties.BOX_SHADOW, v);
    }
    public get boxShadow() {
        return this.getProperty(CssProperties.BOX_SHADOW) as string;
    }

    public set opacity(v: string | number | undefined) {
        this.setProperty(CssProperties.OPACITY, v);
    }
    public get opacity() {
        return this.getProperty(CssProperties.OPACITY);
    }

    // =========================================================================
    // Flexbox & Grid
    // =========================================================================
    public set flex(v: string | number | undefined) {
        this.setProperty(CssProperties.FLEX, v);
    }
    public get flex() {
        return this.getProperty(CssProperties.FLEX);
    }

    public set flexDirection(v: CssFlexDirection | undefined) {
        this.setProperty(CssProperties.FLEX_DIRECTION, v);
    }
    public get flexDirection() {
        return this.getProperty(
            CssProperties.FLEX_DIRECTION
        ) as CssFlexDirection;
    }

    public set flexWrap(v: CssFlexWrap | undefined) {
        this.setProperty(CssProperties.FLEX_WRAP, v);
    }
    public get flexWrap() {
        return this.getProperty(CssProperties.FLEX_WRAP) as CssFlexWrap;
    }

    public set flexFlow(v: string | undefined) {
        this.setProperty(CssProperties.FLEX_FLOW, v);
    }
    public get flexFlow() {
        return this.getProperty(CssProperties.FLEX_FLOW) as string;
    }

    public set justifyContent(v: CssJustify | undefined) {
        this.setProperty(CssProperties.JUSTIFY_CONTENT, v);
    }
    public get justifyContent() {
        return this.getProperty(CssProperties.JUSTIFY_CONTENT) as CssJustify;
    }

    public set alignItems(v: CssAlign | undefined) {
        this.setProperty(CssProperties.ALIGN_ITEMS, v);
    }
    public get alignItems() {
        return this.getProperty(CssProperties.ALIGN_ITEMS) as CssAlign;
    }

    public set alignContent(v: CssAlign | undefined) {
        this.setProperty(CssProperties.ALIGN_CONTENT, v);
    }
    public get alignContent() {
        return this.getProperty(CssProperties.ALIGN_CONTENT) as CssAlign;
    }

    public set order(v: string | number | undefined) {
        this.setProperty(CssProperties.ORDER, v);
    }
    public get order() {
        return this.getProperty(CssProperties.ORDER);
    }

    public set flexGrow(v: string | number | undefined) {
        this.setProperty(CssProperties.FLEX_GROW, v);
    }
    public get flexGrow() {
        return this.getProperty(CssProperties.FLEX_GROW);
    }

    public set flexShrink(v: string | number | undefined) {
        this.setProperty(CssProperties.FLEX_SHRINK, v);
    }
    public get flexShrink() {
        return this.getProperty(CssProperties.FLEX_SHRINK);
    }

    public set flexBasis(v: string | number | undefined) {
        this.setProperty(CssProperties.FLEX_BASIS, v);
    }
    public get flexBasis() {
        return this.getProperty(CssProperties.FLEX_BASIS);
    }

    public set alignSelf(v: CssAlign | undefined) {
        this.setProperty(CssProperties.ALIGN_SELF, v);
    }
    public get alignSelf() {
        return this.getProperty(CssProperties.ALIGN_SELF) as CssAlign;
    }

    public set justifySelf(v: CssAlign | undefined) {
        this.setProperty(CssProperties.JUSTIFY_SELF, v);
    }
    public get justifySelf() {
        return this.getProperty(CssProperties.JUSTIFY_SELF) as CssAlign;
    }

    public set justifyItems(v: CssAlign | undefined) {
        this.setProperty(CssProperties.JUSTIFY_ITEMS, v);
    }
    public get justifyItems() {
        return this.getProperty(CssProperties.JUSTIFY_ITEMS) as CssAlign;
    }

    public set gap(v: string | number | undefined) {
        this.setProperty(CssProperties.GAP, v);
    }
    public get gap() {
        return this.getProperty(CssProperties.GAP);
    }

    public set rowGap(v: string | number | undefined) {
        this.setProperty(CssProperties.ROW_GAP, v);
    }
    public get rowGap() {
        return this.getProperty(CssProperties.ROW_GAP);
    }

    public set columnGap(v: string | number | undefined) {
        this.setProperty(CssProperties.COLUMN_GAP, v);
    }
    public get columnGap() {
        return this.getProperty(CssProperties.COLUMN_GAP);
    }

    public set grid(v: string | undefined) {
        this.setProperty(CssProperties.GRID, v);
    }
    public get grid() {
        return this.getProperty(CssProperties.GRID) as string;
    }

    public set gridArea(v: string | undefined) {
        this.setProperty(CssProperties.GRID_AREA, v);
    }
    public get gridArea() {
        return this.getProperty(CssProperties.GRID_AREA) as string;
    }

    public set gridAutoColumns(v: string | undefined) {
        this.setProperty(CssProperties.GRID_AUTO_COLUMNS, v);
    }
    public get gridAutoColumns() {
        return this.getProperty(CssProperties.GRID_AUTO_COLUMNS) as string;
    }

    public set gridAutoFlow(v: string | undefined) {
        this.setProperty(CssProperties.GRID_AUTO_FLOW, v);
    }
    public get gridAutoFlow() {
        return this.getProperty(CssProperties.GRID_AUTO_FLOW) as string;
    }

    public set gridAutoRows(v: string | undefined) {
        this.setProperty(CssProperties.GRID_AUTO_ROWS, v);
    }
    public get gridAutoRows() {
        return this.getProperty(CssProperties.GRID_AUTO_ROWS) as string;
    }

    public set gridColumn(v: string | undefined) {
        this.setProperty(CssProperties.GRID_COLUMN, v);
    }
    public get gridColumn() {
        return this.getProperty(CssProperties.GRID_COLUMN) as string;
    }

    public set gridColumnEnd(v: string | undefined) {
        this.setProperty(CssProperties.GRID_COLUMN_END, v);
    }
    public get gridColumnEnd() {
        return this.getProperty(CssProperties.GRID_COLUMN_END) as string;
    }

    public set gridColumnGap(v: string | undefined) {
        this.setProperty(CssProperties.GRID_COLUMN_GAP, v);
    }
    public get gridColumnGap() {
        return this.getProperty(CssProperties.GRID_COLUMN_GAP) as string;
    }

    public set gridColumnStart(v: string | undefined) {
        this.setProperty(CssProperties.GRID_COLUMN_START, v);
    }
    public get gridColumnStart() {
        return this.getProperty(CssProperties.GRID_COLUMN_START) as string;
    }

    public set gridGap(v: string | undefined) {
        this.setProperty(CssProperties.GRID_GAP, v);
    }
    public get gridGap() {
        return this.getProperty(CssProperties.GRID_GAP) as string;
    }

    public set gridRow(v: string | undefined) {
        this.setProperty(CssProperties.GRID_ROW, v);
    }
    public get gridRow() {
        return this.getProperty(CssProperties.GRID_ROW) as string;
    }

    public set gridRowEnd(v: string | undefined) {
        this.setProperty(CssProperties.GRID_ROW_END, v);
    }
    public get gridRowEnd() {
        return this.getProperty(CssProperties.GRID_ROW_END) as string;
    }

    public set gridRowGap(v: string | undefined) {
        this.setProperty(CssProperties.GRID_ROW_GAP, v);
    }
    public get gridRowGap() {
        return this.getProperty(CssProperties.GRID_ROW_GAP) as string;
    }

    public set gridRowStart(v: string | undefined) {
        this.setProperty(CssProperties.GRID_ROW_START, v);
    }
    public get gridRowStart() {
        return this.getProperty(CssProperties.GRID_ROW_START) as string;
    }

    public set gridTemplate(v: string | undefined) {
        this.setProperty(CssProperties.GRID_TEMPLATE, v);
    }
    public get gridTemplate() {
        return this.getProperty(CssProperties.GRID_TEMPLATE) as string;
    }

    public set gridTemplateAreas(v: string | undefined) {
        this.setProperty(CssProperties.GRID_TEMPLATE_AREAS, v);
    }
    public get gridTemplateAreas() {
        return this.getProperty(CssProperties.GRID_TEMPLATE_AREAS) as string;
    }

    public set gridTemplateColumns(v: string | undefined) {
        this.setProperty(CssProperties.GRID_TEMPLATE_COLUMNS, v);
    }
    public get gridTemplateColumns() {
        return this.getProperty(CssProperties.GRID_TEMPLATE_COLUMNS) as string;
    }

    public set gridTemplateRows(v: string | undefined) {
        this.setProperty(CssProperties.GRID_TEMPLATE_ROWS, v);
    }
    public get gridTemplateRows() {
        return this.getProperty(CssProperties.GRID_TEMPLATE_ROWS) as string;
    }

    // =========================================================================
    // Typography
    // =========================================================================
    public set color(v: CssColors | undefined) {
        this.setProperty(CssProperties.COLOR, v);
    }
    public get color() {
        return this.getProperty(CssProperties.COLOR) as CssColors;
    }

    public set font(v: string | undefined) {
        this.setProperty(CssProperties.FONT, v);
    }
    public get font() {
        return this.getProperty(CssProperties.FONT) as string;
    }

    public set fontFamily(v: string | undefined) {
        this.setProperty(CssProperties.FONT_FAMILY, v);
    }
    public get fontFamily() {
        return this.getProperty(CssProperties.FONT_FAMILY) as string;
    }

    public set fontSize(v: string | number | undefined) {
        this.setProperty(CssProperties.FONT_SIZE, v);
    }
    public get fontSize() {
        return this.getProperty(CssProperties.FONT_SIZE);
    }

    public set fontStyle(v: string | undefined) {
        this.setProperty(CssProperties.FONT_STYLE, v);
    }
    public get fontStyle() {
        return this.getProperty(CssProperties.FONT_STYLE) as string;
    }

    public set fontVariant(v: string | undefined) {
        this.setProperty(CssProperties.FONT_VARIANT, v);
    }
    public get fontVariant() {
        return this.getProperty(CssProperties.FONT_VARIANT) as string;
    }

    public set fontWeight(v: CssFontWeight | undefined) {
        this.setProperty(CssProperties.FONT_WEIGHT, v);
    }
    public get fontWeight() {
        return this.getProperty(CssProperties.FONT_WEIGHT) as CssFontWeight;
    }

    public set fontSizeAdjust(v: string | undefined) {
        this.setProperty(CssProperties.FONT_SIZE_ADJUST, v);
    }
    public get fontSizeAdjust() {
        return this.getProperty(CssProperties.FONT_SIZE_ADJUST) as string;
    }

    public set fontStretch(v: string | undefined) {
        this.setProperty(CssProperties.FONT_STRETCH, v);
    }
    public get fontStretch() {
        return this.getProperty(CssProperties.FONT_STRETCH) as string;
    }

    public set lineHeight(v: string | number | undefined) {
        this.setProperty(CssProperties.LINE_HEIGHT, v);
    }
    public get lineHeight() {
        return this.getProperty(CssProperties.LINE_HEIGHT);
    }

    public set textAlign(v: CssTextAlign | undefined) {
        this.setProperty(CssProperties.TEXT_ALIGN, v);
    }
    public get textAlign() {
        return this.getProperty(CssProperties.TEXT_ALIGN) as CssTextAlign;
    }

    public set textAlignLast(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_ALIGN_LAST, v);
    }
    public get textAlignLast() {
        return this.getProperty(CssProperties.TEXT_ALIGN_LAST) as string;
    }

    public set textDecoration(v: CssTextDecoration | undefined) {
        this.setProperty(CssProperties.TEXT_DECORATION, v);
    }
    public get textDecoration() {
        return this.getProperty(
            CssProperties.TEXT_DECORATION
        ) as CssTextDecoration;
    }

    public set textDecorationColor(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_DECORATION_COLOR, v);
    }
    public get textDecorationColor() {
        return this.getProperty(CssProperties.TEXT_DECORATION_COLOR) as string;
    }

    public set textDecorationLine(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_DECORATION_LINE, v);
    }
    public get textDecorationLine() {
        return this.getProperty(CssProperties.TEXT_DECORATION_LINE) as string;
    }

    public set textDecorationStyle(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_DECORATION_STYLE, v);
    }
    public get textDecorationStyle() {
        return this.getProperty(CssProperties.TEXT_DECORATION_STYLE) as string;
    }

    public set textIndent(v: string | number | undefined) {
        this.setProperty(CssProperties.TEXT_INDENT, v);
    }
    public get textIndent() {
        return this.getProperty(CssProperties.TEXT_INDENT);
    }

    public set textJustify(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_JUSTIFY, v);
    }
    public get textJustify() {
        return this.getProperty(CssProperties.TEXT_JUSTIFY) as string;
    }

    public set textOverflow(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_OVERFLOW, v);
    }
    public get textOverflow() {
        return this.getProperty(CssProperties.TEXT_OVERFLOW) as string;
    }

    public set textShadow(v: string | undefined) {
        this.setProperty(CssProperties.TEXT_SHADOW, v);
    }
    public get textShadow() {
        return this.getProperty(CssProperties.TEXT_SHADOW) as string;
    }

    public set textTransform(v: CssTextTransform | undefined) {
        this.setProperty(CssProperties.TEXT_TRANSFORM, v);
    }
    public get textTransform() {
        return this.getProperty(
            CssProperties.TEXT_TRANSFORM
        ) as CssTextTransform;
    }

    public set whiteSpace(v: CssWhiteSpace | undefined) {
        this.setProperty(CssProperties.WHITE_SPACE, v);
    }
    public get whiteSpace() {
        return this.getProperty(CssProperties.WHITE_SPACE) as CssWhiteSpace;
    }

    public set wordBreak(v: string | undefined) {
        this.setProperty(CssProperties.WORD_BREAK, v);
    }
    public get wordBreak() {
        return this.getProperty(CssProperties.WORD_BREAK) as string;
    }

    public set wordSpacing(v: string | number | undefined) {
        this.setProperty(CssProperties.WORD_SPACING, v);
    }
    public get wordSpacing() {
        return this.getProperty(CssProperties.WORD_SPACING);
    }

    public set wordWrap(v: string | undefined) {
        this.setProperty(CssProperties.WORD_WRAP, v);
    }
    public get wordWrap() {
        return this.getProperty(CssProperties.WORD_WRAP) as string;
    }

    public set letterSpacing(v: string | number | undefined) {
        this.setProperty(CssProperties.LETTER_SPACING, v);
    }
    public get letterSpacing() {
        return this.getProperty(CssProperties.LETTER_SPACING);
    }

    public set direction(v: string | undefined) {
        this.setProperty(CssProperties.DIRECTION, v);
    }
    public get direction() {
        return this.getProperty(CssProperties.DIRECTION) as string;
    }

    // =========================================================================
    // Backgrounds
    // =========================================================================
    public set background(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND, v);
    }
    public get background() {
        return this.getProperty(CssProperties.BACKGROUND) as string;
    }

    public set backgroundAttachment(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_ATTACHMENT, v);
    }
    public get backgroundAttachment() {
        return this.getProperty(CssProperties.BACKGROUND_ATTACHMENT) as string;
    }

    public set backgroundClip(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_CLIP, v);
    }
    public get backgroundClip() {
        return this.getProperty(CssProperties.BACKGROUND_CLIP) as string;
    }

    public set backgroundColor(v: CssColors | undefined) {
        this.setProperty(CssProperties.BACKGROUND_COLOR, v);
    }
    public get backgroundColor() {
        return this.getProperty(CssProperties.BACKGROUND_COLOR) as CssColors;
    }

    public set backgroundImage(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_IMAGE, v);
    }
    public get backgroundImage() {
        return this.getProperty(CssProperties.BACKGROUND_IMAGE) as string;
    }

    public set backgroundOrigin(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_ORIGIN, v);
    }
    public get backgroundOrigin() {
        return this.getProperty(CssProperties.BACKGROUND_ORIGIN) as string;
    }

    public set backgroundPosition(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_POSITION, v);
    }
    public get backgroundPosition() {
        return this.getProperty(CssProperties.BACKGROUND_POSITION) as string;
    }

    public set backgroundRepeat(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_REPEAT, v);
    }
    public get backgroundRepeat() {
        return this.getProperty(CssProperties.BACKGROUND_REPEAT) as string;
    }

    public set backgroundSize(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_SIZE, v);
    }
    public get backgroundSize() {
        return this.getProperty(CssProperties.BACKGROUND_SIZE) as string;
    }

    public set backgroundBlendMode(v: string | undefined) {
        this.setProperty(CssProperties.BACKGROUND_BLEND_MODE, v);
    }
    public get backgroundBlendMode() {
        return this.getProperty(CssProperties.BACKGROUND_BLEND_MODE) as string;
    }

    // =========================================================================
    // Borders & Outline
    // =========================================================================
    public set border(v: string | undefined) {
        this.setProperty(CssProperties.BORDER, v);
    }
    public get border() {
        return this.getProperty(CssProperties.BORDER) as string;
    }

    public set borderBottom(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM, v);
    }
    public get borderBottom() {
        return this.getProperty(CssProperties.BORDER_BOTTOM) as string;
    }

    public set borderBottomColor(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM_COLOR, v);
    }
    public get borderBottomColor() {
        return this.getProperty(CssProperties.BORDER_BOTTOM_COLOR) as string;
    }

    public set borderBottomLeftRadius(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM_LEFT_RADIUS, v);
    }
    public get borderBottomLeftRadius() {
        return this.getProperty(CssProperties.BORDER_BOTTOM_LEFT_RADIUS);
    }

    public set borderBottomRightRadius(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM_RIGHT_RADIUS, v);
    }
    public get borderBottomRightRadius() {
        return this.getProperty(CssProperties.BORDER_BOTTOM_RIGHT_RADIUS);
    }

    public set borderBottomStyle(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM_STYLE, v);
    }
    public get borderBottomStyle() {
        return this.getProperty(CssProperties.BORDER_BOTTOM_STYLE) as string;
    }

    public set borderBottomWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_BOTTOM_WIDTH, v);
    }
    public get borderBottomWidth() {
        return this.getProperty(CssProperties.BORDER_BOTTOM_WIDTH);
    }

    public set borderCollapse(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_COLLAPSE, v);
    }
    public get borderCollapse() {
        return this.getProperty(CssProperties.BORDER_COLLAPSE) as string;
    }

    public set borderColor(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_COLOR, v);
    }
    public get borderColor() {
        return this.getProperty(CssProperties.BORDER_COLOR) as string;
    }

    public set borderImage(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE, v);
    }
    public get borderImage() {
        return this.getProperty(CssProperties.BORDER_IMAGE) as string;
    }

    public set borderImageOutset(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE_OUTSET, v);
    }
    public get borderImageOutset() {
        return this.getProperty(CssProperties.BORDER_IMAGE_OUTSET) as string;
    }

    public set borderImageRepeat(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE_REPEAT, v);
    }
    public get borderImageRepeat() {
        return this.getProperty(CssProperties.BORDER_IMAGE_REPEAT) as string;
    }

    public set borderImageSlice(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE_SLICE, v);
    }
    public get borderImageSlice() {
        return this.getProperty(CssProperties.BORDER_IMAGE_SLICE) as string;
    }

    public set borderImageSource(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE_SOURCE, v);
    }
    public get borderImageSource() {
        return this.getProperty(CssProperties.BORDER_IMAGE_SOURCE) as string;
    }

    public set borderImageWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_IMAGE_WIDTH, v);
    }
    public get borderImageWidth() {
        return this.getProperty(CssProperties.BORDER_IMAGE_WIDTH);
    }

    public set borderLeft(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_LEFT, v);
    }
    public get borderLeft() {
        return this.getProperty(CssProperties.BORDER_LEFT) as string;
    }

    public set borderLeftColor(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_LEFT_COLOR, v);
    }
    public get borderLeftColor() {
        return this.getProperty(CssProperties.BORDER_LEFT_COLOR) as string;
    }

    public set borderLeftStyle(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_LEFT_STYLE, v);
    }
    public get borderLeftStyle() {
        return this.getProperty(CssProperties.BORDER_LEFT_STYLE) as string;
    }

    public set borderLeftWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_LEFT_WIDTH, v);
    }
    public get borderLeftWidth() {
        return this.getProperty(CssProperties.BORDER_LEFT_WIDTH);
    }

    public set borderRadius(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_RADIUS, v);
    }
    public get borderRadius() {
        return this.getProperty(CssProperties.BORDER_RADIUS);
    }

    public set borderRight(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_RIGHT, v);
    }
    public get borderRight() {
        return this.getProperty(CssProperties.BORDER_RIGHT) as string;
    }

    public set borderRightColor(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_RIGHT_COLOR, v);
    }
    public get borderRightColor() {
        return this.getProperty(CssProperties.BORDER_RIGHT_COLOR) as string;
    }

    public set borderRightStyle(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_RIGHT_STYLE, v);
    }
    public get borderRightStyle() {
        return this.getProperty(CssProperties.BORDER_RIGHT_STYLE) as string;
    }

    public set borderRightWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_RIGHT_WIDTH, v);
    }
    public get borderRightWidth() {
        return this.getProperty(CssProperties.BORDER_RIGHT_WIDTH);
    }

    public set borderSpacing(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_SPACING, v);
    }
    public get borderSpacing() {
        return this.getProperty(CssProperties.BORDER_SPACING);
    }

    public set borderStyle(v: CssBorderStyle | undefined) {
        this.setProperty(CssProperties.BORDER_STYLE, v);
    }
    public get borderStyle() {
        return this.getProperty(CssProperties.BORDER_STYLE) as CssBorderStyle;
    }

    public set borderTop(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_TOP, v);
    }
    public get borderTop() {
        return this.getProperty(CssProperties.BORDER_TOP) as string;
    }

    public set borderTopColor(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_TOP_COLOR, v);
    }
    public get borderTopColor() {
        return this.getProperty(CssProperties.BORDER_TOP_COLOR) as string;
    }

    public set borderTopLeftRadius(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_TOP_LEFT_RADIUS, v);
    }
    public get borderTopLeftRadius() {
        return this.getProperty(CssProperties.BORDER_TOP_LEFT_RADIUS);
    }

    public set borderTopRightRadius(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_TOP_RIGHT_RADIUS, v);
    }
    public get borderTopRightRadius() {
        return this.getProperty(CssProperties.BORDER_TOP_RIGHT_RADIUS);
    }

    public set borderTopStyle(v: string | undefined) {
        this.setProperty(CssProperties.BORDER_TOP_STYLE, v);
    }
    public get borderTopStyle() {
        return this.getProperty(CssProperties.BORDER_TOP_STYLE) as string;
    }

    public set borderTopWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_TOP_WIDTH, v);
    }
    public get borderTopWidth() {
        return this.getProperty(CssProperties.BORDER_TOP_WIDTH);
    }

    public set borderWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.BORDER_WIDTH, v);
    }
    public get borderWidth() {
        return this.getProperty(CssProperties.BORDER_WIDTH);
    }

    public set outline(v: string | undefined) {
        this.setProperty(CssProperties.OUTLINE, v);
    }
    public get outline() {
        return this.getProperty(CssProperties.OUTLINE) as string;
    }

    public set outlineColor(v: string | undefined) {
        this.setProperty(CssProperties.OUTLINE_COLOR, v);
    }
    public get outlineColor() {
        return this.getProperty(CssProperties.OUTLINE_COLOR) as string;
    }

    public set outlineOffset(v: string | number | undefined) {
        this.setProperty(CssProperties.OUTLINE_OFFSET, v);
    }
    public get outlineOffset() {
        return this.getProperty(CssProperties.OUTLINE_OFFSET);
    }

    public set outlineStyle(v: string | undefined) {
        this.setProperty(CssProperties.OUTLINE_STYLE, v);
    }
    public get outlineStyle() {
        return this.getProperty(CssProperties.OUTLINE_STYLE) as string;
    }

    public set outlineWidth(v: string | number | undefined) {
        this.setProperty(CssProperties.OUTLINE_WIDTH, v);
    }
    public get outlineWidth() {
        return this.getProperty(CssProperties.OUTLINE_WIDTH);
    }

    // =========================================================================
    // Effects & Animation
    // =========================================================================
    public set transition(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION, v);
    }
    public get transition() {
        return this.getProperty(CssProperties.TRANSITION) as string;
    }

    public set transitionDelay(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION_DELAY, v);
    }
    public get transitionDelay() {
        return this.getProperty(CssProperties.TRANSITION_DELAY) as string;
    }

    public set transitionDuration(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION_DURATION, v);
    }
    public get transitionDuration() {
        return this.getProperty(CssProperties.TRANSITION_DURATION) as string;
    }

    public set transitionProperty(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION_PROPERTY, v);
    }
    public get transitionProperty() {
        return this.getProperty(CssProperties.TRANSITION_PROPERTY) as string;
    }

    public set transitionTimingFunction(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION_TIMING_FUNCTION, v);
    }
    public get transitionTimingFunction() {
        return this.getProperty(
            CssProperties.TRANSITION_TIMING_FUNCTION
        ) as string;
    }

    public set transform(v: string | undefined) {
        this.setProperty(CssProperties.TRANSFORM, v);
    }
    public get transform() {
        return this.getProperty(CssProperties.TRANSFORM) as string;
    }

    public set transformOrigin(v: string | undefined) {
        this.setProperty(CssProperties.TRANSFORM_ORIGIN, v);
    }
    public get transformOrigin() {
        return this.getProperty(CssProperties.TRANSFORM_ORIGIN) as string;
    }

    public set transformStyle(v: string | undefined) {
        this.setProperty(CssProperties.TRANSFORM_STYLE, v);
    }
    public get transformStyle() {
        return this.getProperty(CssProperties.TRANSFORM_STYLE) as string;
    }

    public set animation(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION, v);
    }
    public get animation() {
        return this.getProperty(CssProperties.ANIMATION) as string;
    }

    public set animationDelay(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_DELAY, v);
    }
    public get animationDelay() {
        return this.getProperty(CssProperties.ANIMATION_DELAY) as string;
    }

    public set animationDirection(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_DIRECTION, v);
    }
    public get animationDirection() {
        return this.getProperty(CssProperties.ANIMATION_DIRECTION) as string;
    }

    public set animationDuration(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_DURATION, v);
    }
    public get animationDuration() {
        return this.getProperty(CssProperties.ANIMATION_DURATION) as string;
    }

    public set animationFillMode(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_FILL_MODE, v);
    }
    public get animationFillMode() {
        return this.getProperty(CssProperties.ANIMATION_FILL_MODE) as string;
    }

    public set animationIterationCount(v: string | number | undefined) {
        this.setProperty(CssProperties.ANIMATION_ITERATION_COUNT, v);
    }
    public get animationIterationCount() {
        return this.getProperty(CssProperties.ANIMATION_ITERATION_COUNT);
    }

    public set animationName(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_NAME, v);
    }
    public get animationName() {
        return this.getProperty(CssProperties.ANIMATION_NAME) as string;
    }

    public set animationPlayState(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_PLAY_STATE, v);
    }
    public get animationPlayState() {
        return this.getProperty(CssProperties.ANIMATION_PLAY_STATE) as string;
    }

    public set animationTimingFunction(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_TIMING_FUNCTION, v);
    }
    public get animationTimingFunction() {
        return this.getProperty(
            CssProperties.ANIMATION_TIMING_FUNCTION
        ) as string;
    }

    public set filter(v: string | undefined) {
        this.setProperty(CssProperties.FILTER, v);
    }
    public get filter() {
        return this.getProperty(CssProperties.FILTER) as string;
    }

    public set backdropFilter(v: string | undefined) {
        this.setProperty(CssProperties.BACKDROP_FILTER, v);
    }
    public get backdropFilter() {
        return this.getProperty(CssProperties.BACKDROP_FILTER) as string;
    }

    // =========================================================================
    // Lists & Tables
    // =========================================================================
    public set listStyle(v: string | undefined) {
        this.setProperty(CssProperties.LIST_STYLE, v);
    }
    public get listStyle() {
        return this.getProperty(CssProperties.LIST_STYLE) as string;
    }

    public set listStyleImage(v: string | undefined) {
        this.setProperty(CssProperties.LIST_STYLE_IMAGE, v);
    }
    public get listStyleImage() {
        return this.getProperty(CssProperties.LIST_STYLE_IMAGE) as string;
    }

    public set listStylePosition(v: string | undefined) {
        this.setProperty(CssProperties.LIST_STYLE_POSITION, v);
    }
    public get listStylePosition() {
        return this.getProperty(CssProperties.LIST_STYLE_POSITION) as string;
    }

    public set listStyleType(v: string | undefined) {
        this.setProperty(CssProperties.LIST_STYLE_TYPE, v);
    }
    public get listStyleType() {
        return this.getProperty(CssProperties.LIST_STYLE_TYPE) as string;
    }

    public set tableLayout(v: string | undefined) {
        this.setProperty(CssProperties.TABLE_LAYOUT, v);
    }
    public get tableLayout() {
        return this.getProperty(CssProperties.TABLE_LAYOUT) as string;
    }

    public set captionSide(v: string | undefined) {
        this.setProperty(CssProperties.CAPTION_SIDE, v);
    }
    public get captionSide() {
        return this.getProperty(CssProperties.CAPTION_SIDE) as string;
    }

    public set emptyCells(v: string | undefined) {
        this.setProperty(CssProperties.EMPTY_CELLS, v);
    }
    public get emptyCells() {
        return this.getProperty(CssProperties.EMPTY_CELLS) as string;
    }

    // =========================================================================
    // User Interface
    // =========================================================================
    public set cursor(v: CssCursor | undefined) {
        this.setProperty(CssProperties.CURSOR, v);
    }
    public get cursor() {
        return this.getProperty(CssProperties.CURSOR) as CssCursor;
    }

    public set pointerEvents(v: string | undefined) {
        this.setProperty(CssProperties.POINTER_EVENTS, v);
    }
    public get pointerEvents() {
        return this.getProperty(CssProperties.POINTER_EVENTS) as string;
    }

    public set userSelect(v: string | undefined) {
        this.setProperty(CssProperties.USER_SELECT, v);
    }
    public get userSelect() {
        return this.getProperty(CssProperties.USER_SELECT) as string;
    }

    public set resize(v: string | undefined) {
        this.setProperty(CssProperties.RESIZE, v);
    }
    public get resize() {
        return this.getProperty(CssProperties.RESIZE) as string;
    }

    public set content(v: string | undefined) {
        this.setProperty(CssProperties.CONTENT, v);
    }
    public get content() {
        return this.getProperty(CssProperties.CONTENT) as string;
    }

    public set quotes(v: string | undefined) {
        this.setProperty(CssProperties.QUOTES, v);
    }
    public get quotes() {
        return this.getProperty(CssProperties.QUOTES) as string;
    }

    public set counterIncrement(v: string | undefined) {
        this.setProperty(CssProperties.COUNTER_INCREMENT, v);
    }
    public get counterIncrement() {
        return this.getProperty(CssProperties.COUNTER_INCREMENT) as string;
    }

    public set counterReset(v: string | undefined) {
        this.setProperty(CssProperties.COUNTER_RESET, v);
    }
    public get counterReset() {
        return this.getProperty(CssProperties.COUNTER_RESET) as string;
    }

    public set appearance(v: string | undefined) {
        this.setProperty(CssProperties.APPEARANCE, v);
    }
    public get appearance() {
        return this.getProperty(CssProperties.APPEARANCE) as string;
    }

    public set objectFit(v: string | undefined) {
        this.setProperty(CssProperties.OBJECT_FIT, v);
    }
    public get objectFit() {
        return this.getProperty(CssProperties.OBJECT_FIT) as string;
    }

    public set objectPosition(v: string | undefined) {
        this.setProperty(CssProperties.OBJECT_POSITION, v);
    }
    public get objectPosition() {
        return this.getProperty(CssProperties.OBJECT_POSITION) as string;
    }

    public set willChange(v: string | undefined) {
        this.setProperty(CssProperties.WILL_CHANGE, v);
    }
    public get willChange() {
        return this.getProperty(CssProperties.WILL_CHANGE) as string;
    }
}
