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
import { CssMeasure } from './CssMeasures';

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

    public getProperty(property: string): string | number | undefined {
        return this._properties.get(property);
    }

    /**
     * Generic fluent setter for any CSS property.
     * @param property The CSS property name (kebab-case preferred).
     * @param value The value to set.
     */
    public setCSS(property: string, value: string | number | undefined): this {
        this.setProperty(property, value);
        return this;
    }

    /**
     * Helper for fluent property access.
     * @param property The CSS property name.
     * @param v The value to set (optional).
     * @param unit The unit to append (optional).
     */
    protected fluentAccess<T>(
        property: string,
        v?: T | string | number,
        unit?: CssMeasure
    ): this | T | undefined {
        if (v !== undefined) {
            const val = unit ? `${v}${unit}` : (v as string | number);
            this.setProperty(property, val);
            return this;
        }
        return this.getProperty(property) as T | undefined;
    }

    // =========================================================================
    // Layout
    // =========================================================================
    public all(v: string, unit?: CssMeasure): this;
    public all(): string | undefined;
    public all(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.ALL, v, unit);
    }

    public display(v: CssDisplay): this;
    public display(): CssDisplay | undefined;
    public display(v?: CssDisplay): this | CssDisplay | undefined {
        return this.fluentAccess<CssDisplay>(CssProperties.DISPLAY, v);
    }

    public position(v: CssPosition): this;
    public position(): CssPosition | undefined;
    public position(v?: CssPosition): this | CssPosition | undefined {
        return this.fluentAccess<CssPosition>(CssProperties.POSITION, v);
    }

    public top(v: string | number, unit?: CssMeasure): this;
    public top(): string | number | undefined;
    public top(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.TOP, v, unit);
    }

    public right(v: string | number, unit?: CssMeasure): this;
    public right(): string | number | undefined;
    public right(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.RIGHT, v, unit);
    }

    public bottom(v: string | number, unit?: CssMeasure): this;
    public bottom(): string | number | undefined;
    public bottom(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BOTTOM,
            v,
            unit
        );
    }

    public left(v: string | number, unit?: CssMeasure): this;
    public left(): string | number | undefined;
    public left(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.LEFT, v, unit);
    }

    public zIndex(v: string | number, unit?: CssMeasure): this;
    public zIndex(): string | number | undefined;
    public zIndex(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.Z_INDEX,
            v,
            unit
        );
    }

    public float(v: string, unit?: CssMeasure): this;
    public float(): string | undefined;
    public float(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FLOAT, v, unit);
    }

    public clear(v: string, unit?: CssMeasure): this;
    public clear(): string | undefined;
    public clear(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.CLEAR, v, unit);
    }

    public visibility(v: string): this;
    public visibility(): string | undefined;
    public visibility(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.VISIBILITY, v);
    }

    public overflow(v: CssOverflow): this;
    public overflow(): CssOverflow | undefined;
    public overflow(v?: CssOverflow): this | CssOverflow | undefined {
        return this.fluentAccess<CssOverflow>(CssProperties.OVERFLOW, v);
    }

    public overflowX(v: CssOverflow): this;
    public overflowX(): CssOverflow | undefined;
    public overflowX(v?: CssOverflow): this | CssOverflow | undefined {
        return this.fluentAccess<CssOverflow>(CssProperties.OVERFLOW_X, v);
    }

    public overflowY(v: CssOverflow): this;
    public overflowY(): CssOverflow | undefined;
    public overflowY(v?: CssOverflow): this | CssOverflow | undefined {
        return this.fluentAccess<CssOverflow>(CssProperties.OVERFLOW_Y, v);
    }

    public clip(v: string, unit?: CssMeasure): this;
    public clip(): string | undefined;
    public clip(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.CLIP, v, unit);
    }

    public clipPath(v: string, unit?: CssMeasure): this;
    public clipPath(): string | undefined;
    public clipPath(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.CLIP_PATH, v, unit);
    }

    // =========================================================================
    // Box Model
    // =========================================================================
    public width(v: string | number, unit?: CssMeasure): this;
    public width(): string | number | undefined;
    public width(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.WIDTH, v, unit);
    }

    public height(v: string | number, unit?: CssMeasure): this;
    public height(): string | number | undefined;
    public height(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.HEIGHT,
            v,
            unit
        );
    }

    public minWidth(v: string | number, unit?: CssMeasure): this;
    public minWidth(): string | number | undefined;
    public minWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MIN_WIDTH,
            v,
            unit
        );
    }

    public minHeight(v: string | number, unit?: CssMeasure): this;
    public minHeight(): string | number | undefined;
    public minHeight(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MIN_HEIGHT,
            v,
            unit
        );
    }

    public maxWidth(v: string | number, unit?: CssMeasure): this;
    public maxWidth(): string | number | undefined;
    public maxWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MAX_WIDTH,
            v,
            unit
        );
    }

    public maxHeight(v: string | number, unit?: CssMeasure): this;
    public maxHeight(): string | number | undefined;
    public maxHeight(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MAX_HEIGHT,
            v,
            unit
        );
    }

    public margin(v: string | number, unit?: CssMeasure): this;
    public margin(margin: number, unit: CssMeasure): this;
    public margin(
        top: number,
        right: number,
        bottom: number,
        left: number,
        unit?: CssMeasure
    ): this;
    public margin(): string | number | undefined;
    public margin(
        v?: string | number,
        v2?: CssMeasure | number,
        v3?: number,
        v4?: number,
        v5?: CssMeasure
    ): this | string | number | undefined {
        if (
            typeof v === 'number' &&
            typeof v2 === 'number' &&
            typeof v3 === 'number' &&
            typeof v4 === 'number'
        ) {
            const u = v5 || CssMeasure.PX;
            return this.fluentAccess<string>(
                CssProperties.MARGIN,
                `${v}${u} ${v2}${u} ${v3}${u} ${v4}${u}`
            );
        }
        return this.fluentAccess<string | number>(
            CssProperties.MARGIN,
            v,
            v2 as CssMeasure
        );
    }

    public marginTop(v: string | number, unit?: CssMeasure): this;
    public marginTop(): string | number | undefined;
    public marginTop(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MARGIN_TOP,
            v,
            unit
        );
    }

    public marginRight(v: string | number, unit?: CssMeasure): this;
    public marginRight(): string | number | undefined;
    public marginRight(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MARGIN_RIGHT,
            v,
            unit
        );
    }

    public marginBottom(v: string | number, unit?: CssMeasure): this;
    public marginBottom(): string | number | undefined;
    public marginBottom(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MARGIN_BOTTOM,
            v,
            unit
        );
    }

    public marginLeft(v: string | number, unit?: CssMeasure): this;
    public marginLeft(): string | number | undefined;
    public marginLeft(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.MARGIN_LEFT,
            v,
            unit
        );
    }

    public padding(v: string | number, unit?: CssMeasure): this;
    public padding(padding: number, unit: CssMeasure): this;
    public padding(
        top: number,
        right: number,
        bottom: number,
        left: number,
        unit?: CssMeasure
    ): this;
    public padding(): string | number | undefined;
    public padding(
        v?: string | number,
        v2?: CssMeasure | number,
        v3?: number,
        v4?: number,
        v5?: CssMeasure
    ): this | string | number | undefined {
        if (
            typeof v === 'number' &&
            typeof v2 === 'number' &&
            typeof v3 === 'number' &&
            typeof v4 === 'number'
        ) {
            const u = v5 || CssMeasure.PX;
            return this.fluentAccess<string>(
                CssProperties.PADDING,
                `${v}${u} ${v2}${u} ${v3}${u} ${v4}${u}`
            );
        }
        return this.fluentAccess<string | number>(
            CssProperties.PADDING,
            v,
            v2 as CssMeasure
        );
    }

    public paddingTop(v: string | number, unit?: CssMeasure): this;
    public paddingTop(): string | number | undefined;
    public paddingTop(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.PADDING_TOP,
            v,
            unit
        );
    }

    public paddingRight(v: string | number, unit?: CssMeasure): this;
    public paddingRight(): string | number | undefined;
    public paddingRight(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.PADDING_RIGHT,
            v,
            unit
        );
    }

    public paddingBottom(v: string | number, unit?: CssMeasure): this;
    public paddingBottom(): string | number | undefined;
    public paddingBottom(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.PADDING_BOTTOM,
            v,
            unit
        );
    }

    public paddingLeft(v: string | number, unit?: CssMeasure): this;
    public paddingLeft(): string | number | undefined;
    public paddingLeft(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.PADDING_LEFT,
            v,
            unit
        );
    }

    public boxSizing(v: CssBoxSizing): this;
    public boxSizing(): CssBoxSizing | undefined;
    public boxSizing(v?: CssBoxSizing): this | CssBoxSizing | undefined {
        return this.fluentAccess<CssBoxSizing>(CssProperties.BOX_SIZING, v);
    }

    public boxShadow(v: string, unit?: CssMeasure): this;
    public boxShadow(): string | undefined;
    public boxShadow(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BOX_SHADOW, v, unit);
    }

    public opacity(v: string | number, unit?: CssMeasure): this;
    public opacity(): string | number | undefined;
    public opacity(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.OPACITY,
            v,
            unit
        );
    }

    // =========================================================================
    // Flexbox & Grid
    // =========================================================================
    public flex(
        direction: CssFlexDirection,
        justify?: CssJustify,
        align?: CssAlign
    ): this;
    public flex(v: string | number, unit?: CssMeasure): this;
    public flex(): string | number | undefined;
    public flex(
        v?: string | number | CssFlexDirection,
        v2?: CssMeasure | CssJustify,
        v3?: CssAlign
    ): this | string | number | undefined {
        const isDirection = (val: any): val is CssFlexDirection => {
            return Object.values(CssFlexDirection).includes(val as any);
        };

        if (
            (v !== undefined && isDirection(v)) ||
            (arguments.length > 1 &&
                v2 &&
                Object.values(CssJustify).includes(v2 as any)) // Disambiguation heuristics
        ) {
            this.display(CssDisplay.FLEX);
            this.flexDirection(
                (v as CssFlexDirection) || CssFlexDirection.COLUMN
            );
            if (v2) {
                this.justifyContent((v2 as CssJustify) || CssJustify.START);
            } else {
                this.justifyContent(CssJustify.START);
            }
            if (v3) {
                this.alignItems(v3 as CssAlign);
            } else {
                this.alignItems(CssAlign.STRETCH);
            }
            return this;
        }

        // Standard property setter
        return this.fluentAccess<string | number>(
            CssProperties.FLEX,
            v as string | number,
            v2 as CssMeasure
        );
    }

    public flexDirection(v: CssFlexDirection): this;
    public flexDirection(): CssFlexDirection | undefined;
    public flexDirection(
        v?: CssFlexDirection
    ): this | CssFlexDirection | undefined {
        return this.fluentAccess<CssFlexDirection>(
            CssProperties.FLEX_DIRECTION,
            v
        );
    }

    public flexWrap(v: CssFlexWrap): this;
    public flexWrap(): CssFlexWrap | undefined;
    public flexWrap(v?: CssFlexWrap): this | CssFlexWrap | undefined {
        return this.fluentAccess<CssFlexWrap>(CssProperties.FLEX_WRAP, v);
    }

    public flexFlow(v: string, unit?: CssMeasure): this;
    public flexFlow(): string | undefined;
    public flexFlow(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FLEX_FLOW, v, unit);
    }

    public justifyContent(v: CssJustify): this;
    public justifyContent(): CssJustify | undefined;
    public justifyContent(v?: CssJustify): this | CssJustify | undefined {
        return this.fluentAccess<CssJustify>(CssProperties.JUSTIFY_CONTENT, v);
    }

    public alignItems(v: CssAlign): this;
    public alignItems(): CssAlign | undefined;
    public alignItems(v?: CssAlign): this | CssAlign | undefined {
        return this.fluentAccess<CssAlign>(CssProperties.ALIGN_ITEMS, v);
    }

    public alignContent(v: CssAlign): this;
    public alignContent(): CssAlign | undefined;
    public alignContent(v?: CssAlign): this | CssAlign | undefined {
        return this.fluentAccess<CssAlign>(CssProperties.ALIGN_CONTENT, v);
    }

    public order(v: string | number, unit?: CssMeasure): this;
    public order(): string | number | undefined;
    public order(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.ORDER, v, unit);
    }

    public flexGrow(v: string | number, unit?: CssMeasure): this;
    public flexGrow(): string | number | undefined;
    public flexGrow(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.FLEX_GROW,
            v,
            unit
        );
    }

    public flexShrink(v: string | number, unit?: CssMeasure): this;
    public flexShrink(): string | number | undefined;
    public flexShrink(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.FLEX_SHRINK,
            v,
            unit
        );
    }

    public flexBasis(v: string | number, unit?: CssMeasure): this;
    public flexBasis(): string | number | undefined;
    public flexBasis(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.FLEX_BASIS,
            v,
            unit
        );
    }

    public alignSelf(v: CssAlign): this;
    public alignSelf(): CssAlign | undefined;
    public alignSelf(v?: CssAlign): this | CssAlign | undefined {
        return this.fluentAccess<CssAlign>(CssProperties.ALIGN_SELF, v);
    }

    public justifySelf(v: CssAlign): this;
    public justifySelf(): CssAlign | undefined;
    public justifySelf(v?: CssAlign): this | CssAlign | undefined {
        return this.fluentAccess<CssAlign>(CssProperties.JUSTIFY_SELF, v);
    }

    public justifyItems(v: CssAlign): this;
    public justifyItems(): CssAlign | undefined;
    public justifyItems(v?: CssAlign): this | CssAlign | undefined {
        return this.fluentAccess<CssAlign>(CssProperties.JUSTIFY_ITEMS, v);
    }

    public gap(v: string | number, unit?: CssMeasure): this;
    public gap(): string | number | undefined;
    public gap(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(CssProperties.GAP, v, unit);
    }

    public rowGap(v: string | number, unit?: CssMeasure): this;
    public rowGap(): string | number | undefined;
    public rowGap(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.ROW_GAP,
            v,
            unit
        );
    }

    public columnGap(v: string | number, unit?: CssMeasure): this;
    public columnGap(): string | number | undefined;
    public columnGap(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.COLUMN_GAP,
            v,
            unit
        );
    }

    public grid(v: string, unit?: CssMeasure): this;
    public grid(): string | undefined;
    public grid(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID, v, unit);
    }

    public gridArea(v: string, unit?: CssMeasure): this;
    public gridArea(): string | undefined;
    public gridArea(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_AREA, v, unit);
    }

    public gridAutoColumns(v: string, unit?: CssMeasure): this;
    public gridAutoColumns(): string | undefined;
    public gridAutoColumns(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_AUTO_COLUMNS,
            v,
            unit
        );
    }

    public gridAutoFlow(v: string, unit?: CssMeasure): this;
    public gridAutoFlow(): string | undefined;
    public gridAutoFlow(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_AUTO_FLOW, v, unit);
    }

    public gridAutoRows(v: string, unit?: CssMeasure): this;
    public gridAutoRows(): string | undefined;
    public gridAutoRows(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_AUTO_ROWS, v, unit);
    }

    public gridColumn(v: string, unit?: CssMeasure): this;
    public gridColumn(): string | undefined;
    public gridColumn(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_COLUMN, v, unit);
    }

    public gridColumnEnd(v: string, unit?: CssMeasure): this;
    public gridColumnEnd(): string | undefined;
    public gridColumnEnd(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_COLUMN_END,
            v,
            unit
        );
    }

    public gridColumnGap(v: string, unit?: CssMeasure): this;
    public gridColumnGap(): string | undefined;
    public gridColumnGap(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_COLUMN_GAP,
            v,
            unit
        );
    }

    public gridColumnStart(v: string, unit?: CssMeasure): this;
    public gridColumnStart(): string | undefined;
    public gridColumnStart(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_COLUMN_START,
            v,
            unit
        );
    }

    public gridGap(v: string, unit?: CssMeasure): this;
    public gridGap(): string | undefined;
    public gridGap(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_GAP, v, unit);
    }

    public gridRow(v: string, unit?: CssMeasure): this;
    public gridRow(): string | undefined;
    public gridRow(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_ROW, v, unit);
    }

    public gridRowEnd(v: string, unit?: CssMeasure): this;
    public gridRowEnd(): string | undefined;
    public gridRowEnd(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_ROW_END, v, unit);
    }

    public gridRowGap(v: string, unit?: CssMeasure): this;
    public gridRowGap(): string | undefined;
    public gridRowGap(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_ROW_GAP, v, unit);
    }

    public gridRowStart(v: string, unit?: CssMeasure): this;
    public gridRowStart(): string | undefined;
    public gridRowStart(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_ROW_START, v, unit);
    }

    public gridTemplate(v: string, unit?: CssMeasure): this;
    public gridTemplate(): string | undefined;
    public gridTemplate(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.GRID_TEMPLATE, v, unit);
    }

    public gridTemplateAreas(v: string, unit?: CssMeasure): this;
    public gridTemplateAreas(): string | undefined;
    public gridTemplateAreas(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_TEMPLATE_AREAS,
            v,
            unit
        );
    }

    public gridTemplateColumns(v: string, unit?: CssMeasure): this;
    public gridTemplateColumns(): string | undefined;
    public gridTemplateColumns(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_TEMPLATE_COLUMNS,
            v,
            unit
        );
    }

    public gridTemplateRows(v: string, unit?: CssMeasure): this;
    public gridTemplateRows(): string | undefined;
    public gridTemplateRows(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.GRID_TEMPLATE_ROWS,
            v,
            unit
        );
    }

    // =========================================================================
    // Typography
    // =========================================================================
    public color(v: CssColors, unit?: CssMeasure): this;
    public color(): CssColors | undefined;
    public color(
        v?: CssColors,
        unit?: CssMeasure
    ): this | CssColors | undefined {
        return this.fluentAccess<CssColors>(CssProperties.COLOR, v, unit);
    }

    public font(v: string, unit?: CssMeasure): this;
    public font(): string | undefined;
    public font(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FONT, v, unit);
    }

    public fontFamily(v: string, unit?: CssMeasure): this;
    public fontFamily(): string | undefined;
    public fontFamily(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FONT_FAMILY, v, unit);
    }

    public fontSize(v: string | number, unit?: CssMeasure): this;
    public fontSize(): string | number | undefined;
    public fontSize(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.FONT_SIZE,
            v,
            unit
        );
    }

    public fontStyle(v: string): this;
    public fontStyle(): string | undefined;
    public fontStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FONT_STYLE, v);
    }

    public fontVariant(v: string): this;
    public fontVariant(): string | undefined;
    public fontVariant(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FONT_VARIANT, v);
    }

    public fontWeight(v: CssFontWeight): this;
    public fontWeight(): CssFontWeight | undefined;
    public fontWeight(v?: CssFontWeight): this | CssFontWeight | undefined {
        return this.fluentAccess<CssFontWeight>(CssProperties.FONT_WEIGHT, v);
    }

    public fontSizeAdjust(v: string, unit?: CssMeasure): this;
    public fontSizeAdjust(): string | undefined;
    public fontSizeAdjust(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.FONT_SIZE_ADJUST,
            v,
            unit
        );
    }

    public fontStretch(v: string, unit?: CssMeasure): this;
    public fontStretch(): string | undefined;
    public fontStretch(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FONT_STRETCH, v, unit);
    }

    public lineHeight(v: string | number, unit?: CssMeasure): this;
    public lineHeight(): string | number | undefined;
    public lineHeight(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.LINE_HEIGHT,
            v,
            unit
        );
    }

    public textAlign(v: CssTextAlign): this;
    public textAlign(): CssTextAlign | undefined;
    public textAlign(v?: CssTextAlign): this | CssTextAlign | undefined {
        return this.fluentAccess<CssTextAlign>(CssProperties.TEXT_ALIGN, v);
    }

    public textAlignLast(v: string): this;
    public textAlignLast(): string | undefined;
    public textAlignLast(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TEXT_ALIGN_LAST, v);
    }

    public textDecoration(v: CssTextDecoration): this;
    public textDecoration(): CssTextDecoration | undefined;
    public textDecoration(
        v?: CssTextDecoration
    ): this | CssTextDecoration | undefined {
        return this.fluentAccess<CssTextDecoration>(
            CssProperties.TEXT_DECORATION,
            v
        );
    }

    public textDecorationColor(v: string, unit?: CssMeasure): this;
    public textDecorationColor(): string | undefined;
    public textDecorationColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TEXT_DECORATION_COLOR,
            v,
            unit
        );
    }

    public textDecorationLine(v: string, unit?: CssMeasure): this;
    public textDecorationLine(): string | undefined;
    public textDecorationLine(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TEXT_DECORATION_LINE,
            v,
            unit
        );
    }

    public textDecorationStyle(v: string): this;
    public textDecorationStyle(): string | undefined;
    public textDecorationStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TEXT_DECORATION_STYLE,
            v
        );
    }

    public textIndent(v: string | number, unit?: CssMeasure): this;
    public textIndent(): string | number | undefined;
    public textIndent(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.TEXT_INDENT,
            v,
            unit
        );
    }

    public textJustify(v: string, unit?: CssMeasure): this;
    public textJustify(): string | undefined;
    public textJustify(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TEXT_JUSTIFY, v, unit);
    }

    public textOverflow(v: string, unit?: CssMeasure): this;
    public textOverflow(): string | undefined;
    public textOverflow(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TEXT_OVERFLOW, v, unit);
    }

    public textShadow(v: string, unit?: CssMeasure): this;
    public textShadow(): string | undefined;
    public textShadow(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TEXT_SHADOW, v, unit);
    }

    public textTransform(v: CssTextTransform): this;
    public textTransform(): CssTextTransform | undefined;
    public textTransform(
        v?: CssTextTransform
    ): this | CssTextTransform | undefined {
        return this.fluentAccess<CssTextTransform>(
            CssProperties.TEXT_TRANSFORM,
            v
        );
    }

    public whiteSpace(v: CssWhiteSpace): this;
    public whiteSpace(): CssWhiteSpace | undefined;
    public whiteSpace(v?: CssWhiteSpace): this | CssWhiteSpace | undefined {
        return this.fluentAccess<CssWhiteSpace>(CssProperties.WHITE_SPACE, v);
    }

    public wordBreak(v: string, unit?: CssMeasure): this;
    public wordBreak(): string | undefined;
    public wordBreak(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.WORD_BREAK, v, unit);
    }

    public wordSpacing(v: string | number, unit?: CssMeasure): this;
    public wordSpacing(): string | number | undefined;
    public wordSpacing(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.WORD_SPACING,
            v,
            unit
        );
    }

    public wordWrap(v: string, unit?: CssMeasure): this;
    public wordWrap(): string | undefined;
    public wordWrap(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.WORD_WRAP, v, unit);
    }

    public letterSpacing(v: string | number, unit?: CssMeasure): this;
    public letterSpacing(): string | number | undefined;
    public letterSpacing(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.LETTER_SPACING,
            v,
            unit
        );
    }

    public direction(v: string, unit?: CssMeasure): this;
    public direction(): string | undefined;
    public direction(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.DIRECTION, v, unit);
    }

    // =========================================================================
    // Backgrounds
    // =========================================================================
    public background(v: string, unit?: CssMeasure): this;
    public background(): string | undefined;
    public background(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BACKGROUND, v, unit);
    }

    public backgroundAttachment(v: string): this;
    public backgroundAttachment(): string | undefined;
    public backgroundAttachment(v?: string): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKGROUND_ATTACHMENT,
            v
        );
    }

    public backgroundClip(v: string): this;
    public backgroundClip(): string | undefined;
    public backgroundClip(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BACKGROUND_CLIP, v);
    }

    public backgroundColor(v: CssColors, unit?: CssMeasure): this;
    public backgroundColor(): CssColors | undefined;
    public backgroundColor(
        v?: CssColors,
        unit?: CssMeasure
    ): this | CssColors | undefined {
        return this.fluentAccess<CssColors>(
            CssProperties.BACKGROUND_COLOR,
            v,
            unit
        );
    }

    public backgroundImage(v: string, unit?: CssMeasure): this;
    public backgroundImage(): string | undefined;
    public backgroundImage(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKGROUND_IMAGE,
            v,
            unit
        );
    }

    public backgroundOrigin(v: string): this;
    public backgroundOrigin(): string | undefined;
    public backgroundOrigin(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BACKGROUND_ORIGIN, v);
    }

    public backgroundPosition(v: string, unit?: CssMeasure): this;
    public backgroundPosition(): string | undefined;
    public backgroundPosition(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKGROUND_POSITION,
            v,
            unit
        );
    }

    public backgroundRepeat(v: string): this;
    public backgroundRepeat(): string | undefined;
    public backgroundRepeat(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BACKGROUND_REPEAT, v);
    }

    public backgroundSize(v: string, unit?: CssMeasure): this;
    public backgroundSize(): string | undefined;
    public backgroundSize(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKGROUND_SIZE,
            v,
            unit
        );
    }

    public backgroundBlendMode(v: string): this;
    public backgroundBlendMode(): string | undefined;
    public backgroundBlendMode(v?: string): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKGROUND_BLEND_MODE,
            v
        );
    }

    // =========================================================================
    // Borders & Outline
    // =========================================================================
    public border(v: string, unit?: CssMeasure): this;
    public border(): string | undefined;
    public border(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER, v, unit);
    }

    public borderBottom(v: string, unit?: CssMeasure): this;
    public borderBottom(): string | undefined;
    public borderBottom(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_BOTTOM, v, unit);
    }

    public borderBottomColor(v: string, unit?: CssMeasure): this;
    public borderBottomColor(): string | undefined;
    public borderBottomColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_BOTTOM_COLOR,
            v,
            unit
        );
    }

    public borderBottomLeftRadius(v: string | number, unit?: CssMeasure): this;
    public borderBottomLeftRadius(): string | number | undefined;
    public borderBottomLeftRadius(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_BOTTOM_LEFT_RADIUS,
            v,
            unit
        );
    }

    public borderBottomRightRadius(v: string | number, unit?: CssMeasure): this;
    public borderBottomRightRadius(): string | number | undefined;
    public borderBottomRightRadius(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_BOTTOM_RIGHT_RADIUS,
            v,
            unit
        );
    }

    public borderBottomStyle(v: string): this;
    public borderBottomStyle(): string | undefined;
    public borderBottomStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_BOTTOM_STYLE, v);
    }

    public borderBottomWidth(v: string | number, unit?: CssMeasure): this;
    public borderBottomWidth(): string | number | undefined;
    public borderBottomWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_BOTTOM_WIDTH,
            v,
            unit
        );
    }

    public borderCollapse(v: string, unit?: CssMeasure): this;
    public borderCollapse(): string | undefined;
    public borderCollapse(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_COLLAPSE,
            v,
            unit
        );
    }

    public borderColor(v: string, unit?: CssMeasure): this;
    public borderColor(): string | undefined;
    public borderColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_COLOR, v, unit);
    }

    public borderImage(v: string, unit?: CssMeasure): this;
    public borderImage(): string | undefined;
    public borderImage(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_IMAGE, v, unit);
    }

    public borderImageOutset(v: string, unit?: CssMeasure): this;
    public borderImageOutset(): string | undefined;
    public borderImageOutset(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_IMAGE_OUTSET,
            v,
            unit
        );
    }

    public borderImageRepeat(v: string, unit?: CssMeasure): this;
    public borderImageRepeat(): string | undefined;
    public borderImageRepeat(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_IMAGE_REPEAT,
            v,
            unit
        );
    }

    public borderImageSlice(v: string, unit?: CssMeasure): this;
    public borderImageSlice(): string | undefined;
    public borderImageSlice(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_IMAGE_SLICE,
            v,
            unit
        );
    }

    public borderImageSource(v: string, unit?: CssMeasure): this;
    public borderImageSource(): string | undefined;
    public borderImageSource(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_IMAGE_SOURCE,
            v,
            unit
        );
    }

    public borderImageWidth(v: string | number, unit?: CssMeasure): this;
    public borderImageWidth(): string | number | undefined;
    public borderImageWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_IMAGE_WIDTH,
            v,
            unit
        );
    }

    public borderLeft(v: string, unit?: CssMeasure): this;
    public borderLeft(): string | undefined;
    public borderLeft(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_LEFT, v, unit);
    }

    public borderLeftColor(v: string, unit?: CssMeasure): this;
    public borderLeftColor(): string | undefined;
    public borderLeftColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_LEFT_COLOR,
            v,
            unit
        );
    }

    public borderLeftStyle(v: string): this;
    public borderLeftStyle(): string | undefined;
    public borderLeftStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_LEFT_STYLE, v);
    }

    public borderLeftWidth(v: string | number, unit?: CssMeasure): this;
    public borderLeftWidth(): string | number | undefined;
    public borderLeftWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_LEFT_WIDTH,
            v,
            unit
        );
    }

    public borderRadius(v: string | number, unit?: CssMeasure): this;
    public borderRadius(): string | number | undefined;
    public borderRadius(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_RADIUS,
            v,
            unit
        );
    }

    public borderRight(v: string, unit?: CssMeasure): this;
    public borderRight(): string | undefined;
    public borderRight(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_RIGHT, v, unit);
    }

    public borderRightColor(v: string, unit?: CssMeasure): this;
    public borderRightColor(): string | undefined;
    public borderRightColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_RIGHT_COLOR,
            v,
            unit
        );
    }

    public borderRightStyle(v: string): this;
    public borderRightStyle(): string | undefined;
    public borderRightStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_RIGHT_STYLE, v);
    }

    public borderRightWidth(v: string | number, unit?: CssMeasure): this;
    public borderRightWidth(): string | number | undefined;
    public borderRightWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_RIGHT_WIDTH,
            v,
            unit
        );
    }

    public borderSpacing(v: string | number, unit?: CssMeasure): this;
    public borderSpacing(): string | number | undefined;
    public borderSpacing(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_SPACING,
            v,
            unit
        );
    }

    public borderStyle(v: CssBorderStyle): this;
    public borderStyle(): CssBorderStyle | undefined;
    public borderStyle(v?: CssBorderStyle): this | CssBorderStyle | undefined {
        return this.fluentAccess<CssBorderStyle>(CssProperties.BORDER_STYLE, v);
    }

    public borderTop(v: string, unit?: CssMeasure): this;
    public borderTop(): string | undefined;
    public borderTop(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_TOP, v, unit);
    }

    public borderTopColor(v: string, unit?: CssMeasure): this;
    public borderTopColor(): string | undefined;
    public borderTopColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BORDER_TOP_COLOR,
            v,
            unit
        );
    }

    public borderTopLeftRadius(v: string | number, unit?: CssMeasure): this;
    public borderTopLeftRadius(): string | number | undefined;
    public borderTopLeftRadius(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_TOP_LEFT_RADIUS,
            v,
            unit
        );
    }

    public borderTopRightRadius(v: string | number, unit?: CssMeasure): this;
    public borderTopRightRadius(): string | number | undefined;
    public borderTopRightRadius(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_TOP_RIGHT_RADIUS,
            v,
            unit
        );
    }

    public borderTopStyle(v: string): this;
    public borderTopStyle(): string | undefined;
    public borderTopStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.BORDER_TOP_STYLE, v);
    }

    public borderTopWidth(v: string | number, unit?: CssMeasure): this;
    public borderTopWidth(): string | number | undefined;
    public borderTopWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_TOP_WIDTH,
            v,
            unit
        );
    }

    public borderWidth(v: string | number, unit?: CssMeasure): this;
    public borderWidth(): string | number | undefined;
    public borderWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.BORDER_WIDTH,
            v,
            unit
        );
    }

    public outline(v: string, unit?: CssMeasure): this;
    public outline(): string | undefined;
    public outline(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.OUTLINE, v, unit);
    }

    public outlineColor(v: string, unit?: CssMeasure): this;
    public outlineColor(): string | undefined;
    public outlineColor(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.OUTLINE_COLOR, v, unit);
    }

    public outlineOffset(v: string | number, unit?: CssMeasure): this;
    public outlineOffset(): string | number | undefined;
    public outlineOffset(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.OUTLINE_OFFSET,
            v,
            unit
        );
    }

    public outlineStyle(v: string, unit?: CssMeasure): this;
    public outlineStyle(): string | undefined;
    public outlineStyle(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.OUTLINE_STYLE, v, unit);
    }

    public outlineWidth(v: string | number, unit?: CssMeasure): this;
    public outlineWidth(): string | number | undefined;
    public outlineWidth(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.OUTLINE_WIDTH,
            v,
            unit
        );
    }

    // =========================================================================
    // Effects & Animation
    // =========================================================================
    public transition(v: string, unit?: CssMeasure): this;
    public transition(): string | undefined;
    public transition(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TRANSITION, v, unit);
    }

    public transitionDelay(v: string, unit?: CssMeasure): this;
    public transitionDelay(): string | undefined;
    public transitionDelay(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TRANSITION_DELAY,
            v,
            unit
        );
    }

    public transitionDuration(v: string, unit?: CssMeasure): this;
    public transitionDuration(): string | undefined;
    public transitionDuration(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TRANSITION_DURATION,
            v,
            unit
        );
    }

    public transitionProperty(v: string, unit?: CssMeasure): this;
    public transitionProperty(): string | undefined;
    public transitionProperty(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TRANSITION_PROPERTY,
            v,
            unit
        );
    }

    public set transitionTimingFunction(v: string | undefined) {
        this.setProperty(CssProperties.TRANSITION_TIMING_FUNCTION, v);
    }
    public get transitionTimingFunction() {
        return this.getProperty(
            CssProperties.TRANSITION_TIMING_FUNCTION
        ) as string;
    }

    public transform(v: string, unit?: CssMeasure): this;
    public transform(): string | undefined;
    public transform(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TRANSFORM, v, unit);
    }

    public transformOrigin(v: string, unit?: CssMeasure): this;
    public transformOrigin(): string | undefined;
    public transformOrigin(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.TRANSFORM_ORIGIN,
            v,
            unit
        );
    }

    public transformStyle(v: string): this;
    public transformStyle(): string | undefined;
    public transformStyle(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TRANSFORM_STYLE, v);
    }

    public animation(v: string, unit?: CssMeasure): this;
    public animation(): string | undefined;
    public animation(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.ANIMATION, v, unit);
    }

    public animationDelay(v: string, unit?: CssMeasure): this;
    public animationDelay(): string | undefined;
    public animationDelay(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.ANIMATION_DELAY,
            v,
            unit
        );
    }

    public animationDirection(v: string, unit?: CssMeasure): this;
    public animationDirection(): string | undefined;
    public animationDirection(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.ANIMATION_DIRECTION,
            v,
            unit
        );
    }

    public animationDuration(v: string, unit?: CssMeasure): this;
    public animationDuration(): string | undefined;
    public animationDuration(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.ANIMATION_DURATION,
            v,
            unit
        );
    }

    public animationFillMode(v: string, unit?: CssMeasure): this;
    public animationFillMode(): string | undefined;
    public animationFillMode(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.ANIMATION_FILL_MODE,
            v,
            unit
        );
    }

    public animationIterationCount(v: string | number, unit?: CssMeasure): this;
    public animationIterationCount(): string | number | undefined;
    public animationIterationCount(
        v?: string | number,
        unit?: CssMeasure
    ): this | string | number | undefined {
        return this.fluentAccess<string | number>(
            CssProperties.ANIMATION_ITERATION_COUNT,
            v,
            unit
        );
    }

    public animationName(v: string, unit?: CssMeasure): this;
    public animationName(): string | undefined;
    public animationName(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.ANIMATION_NAME, v, unit);
    }

    public animationPlayState(v: string, unit?: CssMeasure): this;
    public animationPlayState(): string | undefined;
    public animationPlayState(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.ANIMATION_PLAY_STATE,
            v,
            unit
        );
    }

    public set animationTimingFunction(v: string | undefined) {
        this.setProperty(CssProperties.ANIMATION_TIMING_FUNCTION, v);
    }
    public get animationTimingFunction() {
        return this.getProperty(
            CssProperties.ANIMATION_TIMING_FUNCTION
        ) as string;
    }

    public filter(v: string, unit?: CssMeasure): this;
    public filter(): string | undefined;
    public filter(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.FILTER, v, unit);
    }

    public backdropFilter(v: string, unit?: CssMeasure): this;
    public backdropFilter(): string | undefined;
    public backdropFilter(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.BACKDROP_FILTER,
            v,
            unit
        );
    }

    // =========================================================================
    // Lists & Tables
    // =========================================================================
    public listStyle(v: string, unit?: CssMeasure): this;
    public listStyle(): string | undefined;
    public listStyle(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.LIST_STYLE, v, unit);
    }

    public listStyleImage(v: string, unit?: CssMeasure): this;
    public listStyleImage(): string | undefined;
    public listStyleImage(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.LIST_STYLE_IMAGE,
            v,
            unit
        );
    }

    public listStylePosition(v: string, unit?: CssMeasure): this;
    public listStylePosition(): string | undefined;
    public listStylePosition(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.LIST_STYLE_POSITION,
            v,
            unit
        );
    }

    public listStyleType(v: string, unit?: CssMeasure): this;
    public listStyleType(): string | undefined;
    public listStyleType(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.LIST_STYLE_TYPE,
            v,
            unit
        );
    }

    public tableLayout(v: string, unit?: CssMeasure): this;
    public tableLayout(): string | undefined;
    public tableLayout(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.TABLE_LAYOUT, v, unit);
    }

    public captionSide(v: string, unit?: CssMeasure): this;
    public captionSide(): string | undefined;
    public captionSide(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.CAPTION_SIDE, v, unit);
    }

    public emptyCells(v: string, unit?: CssMeasure): this;
    public emptyCells(): string | undefined;
    public emptyCells(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.EMPTY_CELLS, v, unit);
    }

    // =========================================================================
    // User Interface
    // =========================================================================
    public cursor(v: CssCursor): this;
    public cursor(): CssCursor | undefined;
    public cursor(v?: CssCursor): this | CssCursor | undefined {
        return this.fluentAccess<CssCursor>(CssProperties.CURSOR, v);
    }

    public pointerEvents(v: string): this;
    public pointerEvents(): string | undefined;
    public pointerEvents(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.POINTER_EVENTS, v);
    }

    public userSelect(v: string): this;
    public userSelect(): string | undefined;
    public userSelect(v?: string): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.USER_SELECT, v);
    }

    public resize(v: string, unit?: CssMeasure): this;
    public resize(): string | undefined;
    public resize(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.RESIZE, v, unit);
    }

    public content(v: string, unit?: CssMeasure): this;
    public content(): string | undefined;
    public content(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.CONTENT, v, unit);
    }

    public quotes(v: string, unit?: CssMeasure): this;
    public quotes(): string | undefined;
    public quotes(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.QUOTES, v, unit);
    }

    public counterIncrement(v: string, unit?: CssMeasure): this;
    public counterIncrement(): string | undefined;
    public counterIncrement(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.COUNTER_INCREMENT,
            v,
            unit
        );
    }

    public counterReset(v: string, unit?: CssMeasure): this;
    public counterReset(): string | undefined;
    public counterReset(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.COUNTER_RESET, v, unit);
    }

    public appearance(v: string, unit?: CssMeasure): this;
    public appearance(): string | undefined;
    public appearance(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.APPEARANCE, v, unit);
    }

    public objectFit(v: string, unit?: CssMeasure): this;
    public objectFit(): string | undefined;
    public objectFit(v?: string, unit?: CssMeasure): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.OBJECT_FIT, v, unit);
    }

    public objectPosition(v: string, unit?: CssMeasure): this;
    public objectPosition(): string | undefined;
    public objectPosition(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(
            CssProperties.OBJECT_POSITION,
            v,
            unit
        );
    }

    public willChange(v: string, unit?: CssMeasure): this;
    public willChange(): string | undefined;
    public willChange(
        v?: string,
        unit?: CssMeasure
    ): this | string | undefined {
        return this.fluentAccess<string>(CssProperties.WILL_CHANGE, v, unit);
    }
}
