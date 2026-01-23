import $ from 'jquery';
import {
    CssProperties,
    CssAlign,
    CssDisplay,
    CssFlexDirection,
    CssJustify,
} from './TawtCSSProperties';
import { CssMeasure } from './CssMeasures';

export abstract class TawtBase {
    protected _jqueryElement: JQuery<HTMLElement>;

    /**
     * Create a new TawtBase.
     * @param tagName The HTML tag name to create (e.g. 'div', 'button').
     */
    constructor(tagName: string) {
        this._jqueryElement = $(`<${tagName}>`);
    }

    // =========================================================================
    // Accessors
    // =========================================================================

    /**
     * Get the underlying JQuery element.
     * Use this only if you need to perform operations not covered by the TawtElement API.
     */
    protected get jqueryElement(): JQuery<HTMLElement> {
        return this._jqueryElement;
    }

    /**
     * Get the underlying native HTMLElement.
     */
    public get htmlElement(): HTMLElement | undefined {
        return this._jqueryElement.get(0);
    }

    // =========================================================================
    // General CSS Access methods
    // =========================================================================

    /**
     * Set a CSS property.
     * @param property The CSS property name.
     * @param value The value to set.
     */
    public setCSS(property: string, value: string | number): this {
        this._jqueryElement.css(property, value);
        return this;
    }

    /**
     * Get a CSS property value.
     * @param property The CSS property name.
     * @returns The value of the property.
     */
    public getCSS(property: string): string {
        return this._jqueryElement.css(property);
    }

    // =========================================================================
    // Layout & Display
    // =========================================================================

    /**
     * Set the display property.
     * @param display The display mode from CssDisplay enum.
     */
    public setDisplay(display: CssDisplay): this {
        return this.setCSS(CssProperties.DISPLAY, display);
    }

    /**
     * Configure flexbox layout and automatically set display to flex.
     * @param direction Flex direction.
     * @param justify Justify content.
     * @param align Align items.
     */
    public setFlex(
        direction: CssFlexDirection = CssFlexDirection.COLUMN,
        justify: CssJustify = CssJustify.START,
        align: CssAlign = CssAlign.STRETCH
    ): this {
        this.setDisplay(CssDisplay.FLEX);
        this.setCSS(CssProperties.FLEX_DIRECTION, direction);
        this.setCSS(CssProperties.JUSTIFY_CONTENT, justify);
        this.setCSS(CssProperties.ALIGN_ITEMS, align);
        return this;
    }

    /**
     * Set flex-direction property.
     */
    public setFlexDirection(direction: string): this {
        return this.setCSS(CssProperties.FLEX_DIRECTION, direction);
    }

    /**
     * Set flex-wrap property.
     */
    public setFlexWrap(wrap: string): this {
        return this.setCSS(CssProperties.FLEX_WRAP, wrap);
    }

    /**
     * Set justify-content property.
     */
    public setJustifyContent(justify: string): this {
        return this.setCSS(CssProperties.JUSTIFY_CONTENT, justify);
    }

    /**
     * Set align-items property.
     */
    public setAlignItems(align: string): this {
        return this.setCSS(CssProperties.ALIGN_ITEMS, align);
    }

    /**
     * Set align-self property.
     */
    public setAlignSelf(align: string): this {
        return this.setCSS(CssProperties.ALIGN_SELF, align);
    }

    /**
     * Set justify-self property.
     */
    public setJustifySelf(justify: string): this {
        return this.setCSS(CssProperties.JUSTIFY_SELF, justify);
    }

    /**
     * Set justify-items property.
     */
    public setJustifyItems(justify: string): this {
        return this.setCSS(CssProperties.JUSTIFY_ITEMS, justify);
    }

    /**
     * Set align-content property.
     */
    public setAlignContent(align: string): this {
        return this.setCSS(CssProperties.ALIGN_CONTENT, align);
    }

    /**
     * Set flex-grow property.
     */
    public setFlexGrow(grow: string | number): this {
        return this.setCSS(CssProperties.FLEX_GROW, grow);
    }

    /**
     * Set flex-shrink property.
     */
    public setFlexShrink(shrink: string | number): this {
        return this.setCSS(CssProperties.FLEX_SHRINK, shrink);
    }

    /**
     * Set flex-basis property.
     */
    public setFlexBasis(basis: string | number): this;
    public setFlexBasis(basis: number, unit: CssMeasure): this;
    public setFlexBasis(basis: string | number, unit?: CssMeasure): this {
        const value = unit ? `${basis}${unit}` : basis;
        return this.setCSS(CssProperties.FLEX_BASIS, value);
    }

    /**
     * Set the order property for a flex item.
     */
    public setOrder(order: string | number): this {
        return this.setCSS(CssProperties.ORDER, order);
    }

    // =========================================================================
    // Dimensions & Sizing
    // =========================================================================

    /**
     * Set width. Accepts number (px) or string ("100%", "10rem").
     */
    public setWidth(width: string | number): this;
    public setWidth(width: number, unit: CssMeasure): this;
    public setWidth(width: string | number, unit?: CssMeasure): this {
        const value = unit ? `${width}${unit}` : width;
        return this.setCSS(CssProperties.WIDTH, value);
    }

    /**
     * Set height. Accepts number (px) or string ("100%", "50vh").
     */
    public setHeight(height: string | number): this;
    public setHeight(height: number, unit: CssMeasure): this;
    public setHeight(height: string | number, unit?: CssMeasure): this {
        const value = unit ? `${height}${unit}` : height;
        return this.setCSS(CssProperties.HEIGHT, value);
    }

    /**
     * Set both width and height.
     */
    public setSize(width: string | number, height: string | number): this;
    public setSize(width: number, height: number, unit: CssMeasure): this;
    public setSize(
        width: number,
        widthUnit: CssMeasure,
        height: number,
        heightUnit: CssMeasure
    ): this;
    public setSize(
        width: string | number,
        arg2: string | number | CssMeasure,
        arg3?: string | number | CssMeasure,
        arg4?: CssMeasure
    ): this {
        const isArg2Unit = Object.values(CssMeasure).includes(
            arg2 as CssMeasure
        );
        if (isArg2Unit) {
            this.setWidth(width as number, arg2 as CssMeasure);
            if (typeof arg3 === 'number' && arg4) {
                this.setHeight(arg3 as number, arg4);
            }
            return this;
        }

        const isArg3Unit =
            arg3 && Object.values(CssMeasure).includes(arg3 as CssMeasure);
        if (isArg3Unit) {
            const unit = arg3 as CssMeasure;
            this.setWidth(width as number, unit);
            this.setHeight(arg2 as number, unit);
            return this;
        }

        this.setWidth(width as string | number);
        this.setHeight(arg2 as string | number);
        return this;
    }

    // =========================================================================
    // Positioning
    // =========================================================================

    /**
     * Set position property (e.g., relative, absolute).
     */
    public setPosition(position: string): this {
        return this.setCSS(CssProperties.POSITION, position);
    }

    /**
     * Set top position.
     */
    public setTop(top: string | number): this;
    public setTop(top: number, unit: CssMeasure): this;
    public setTop(top: string | number, unit?: CssMeasure): this {
        const value = unit ? `${top}${unit}` : top;
        return this.setCSS(CssProperties.TOP, value);
    }

    /**
     * Set right position.
     */
    public setRight(right: string | number): this;
    public setRight(right: number, unit: CssMeasure): this;
    public setRight(right: string | number, unit?: CssMeasure): this {
        const value = unit ? `${right}${unit}` : right;
        return this.setCSS(CssProperties.RIGHT, value);
    }

    /**
     * Set bottom position.
     */
    public setBottom(bottom: string | number): this;
    public setBottom(bottom: number, unit: CssMeasure): this;
    public setBottom(bottom: string | number, unit?: CssMeasure): this {
        const value = unit ? `${bottom}${unit}` : bottom;
        return this.setCSS(CssProperties.BOTTOM, value);
    }

    /**
     * Set left position.
     */
    public setLeft(left: string | number): this;
    public setLeft(left: number, unit: CssMeasure): this;
    public setLeft(left: string | number, unit?: CssMeasure): this {
        const value = unit ? `${left}${unit}` : left;
        return this.setCSS(CssProperties.LEFT, value);
    }

    // =========================================================================
    // Spacing (Margin, Padding, Gap)
    // =========================================================================

    /**
     * Set padding (internal spacing).
     */
    public setPadding(padding: string | number): this;
    public setPadding(padding: number, unit: CssMeasure): this;
    public setPadding(padding: string | number, unit?: CssMeasure): this {
        const value = unit ? `${padding}${unit}` : padding;
        return this.setCSS(CssProperties.PADDING, value);
    }

    /**
     * Set margin (external spacing).
     */
    public setMargin(margin: string | number): this;
    public setMargin(margin: number, unit: CssMeasure): this;
    public setMargin(margin: string | number, unit?: CssMeasure): this {
        const value = unit ? `${margin}${unit}` : margin;
        return this.setCSS(CssProperties.MARGIN, value);
    }

    /**
     * Set gap property (for flex/grid).
     */
    public setGap(gap: string | number): this;
    public setGap(gap: number, unit: CssMeasure): this;
    public setGap(gap: string | number, unit?: CssMeasure): this {
        const value = unit ? `${gap}${unit}` : gap;
        return this.setCSS(CssProperties.GAP, value);
    }

    // =========================================================================
    // Borders
    // =========================================================================

    /**
     * Set border shorthand.
     * Ex: setBorder("1px solid black")
     */
    public setBorder(border: string): this {
        return this.setCSS(CssProperties.BORDER, border);
    }

    /**
     * Set border radius.
     */
    public setBorderRadius(radius: string | number): this;
    public setBorderRadius(radius: number, unit: CssMeasure): this;
    public setBorderRadius(radius: string | number, unit?: CssMeasure): this {
        const value = unit ? `${radius}${unit}` : radius;
        return this.setCSS(CssProperties.BORDER_RADIUS, value);
    }

    /**
     * Set border color.
     */
    public setBorderColor(color: string): this {
        return this.setCSS(CssProperties.BORDER_COLOR, color);
    }

    /**
     * Set border style.
     */
    public setBorderStyle(style: string): this {
        return this.setCSS(CssProperties.BORDER_STYLE, style);
    }

    /**
     * Set border width.
     */
    public setBorderWidth(width: string | number): this;
    public setBorderWidth(width: number, unit: CssMeasure): this;
    public setBorderWidth(width: string | number, unit?: CssMeasure): this {
        const value = unit ? `${width}${unit}` : width;
        return this.setCSS(CssProperties.BORDER_WIDTH, value);
    }

    // =========================================================================
    // Typography & Font
    // =========================================================================

    /**
     * Set text color.
     * @alias setForeground
     */
    public setColor(color: string): this {
        return this.setCSS(CssProperties.COLOR, color);
    }

    /**
     * Alias for setColor, similar to Java Swing.
     */
    public setForeground(color: string): this {
        return this.setColor(color);
    }

    /**
     * Set background color.
     */
    public setBackground(color: string): this {
        return this.setCSS(CssProperties.BACKGROUND_COLOR, color);
    }

    /**
     * Set font size.
     */
    public setFontSize(size: string | number): this;
    public setFontSize(size: number, unit: CssMeasure): this;
    public setFontSize(size: string | number, unit?: CssMeasure): this {
        const value = unit ? `${size}${unit}` : size;
        return this.setCSS(CssProperties.FONT_SIZE, value);
    }

    /**
     * Set font weight.
     */
    public setFontWeight(weight: string | number): this {
        return this.setCSS(CssProperties.FONT_WEIGHT, weight);
    }

    /**
     * Set font family.
     */
    public setFontFamily(fontFamily: string): this {
        return this.setCSS(CssProperties.FONT_FAMILY, fontFamily);
    }

    /**
     * Set text alignment (left, center, right, justify).
     */
    public setTextAlign(align: string): this {
        return this.setCSS(CssProperties.TEXT_ALIGN, align);
    }

    /**
     * Set text decoration (none, underline, etc.).
     */
    public setTextDecoration(decoration: string): this {
        return this.setCSS(CssProperties.TEXT_DECORATION, decoration);
    }

    /**
     * Set text transform (uppercase, lowercase, capitalize).
     */
    public setTextTransform(transform: string): this {
        return this.setCSS(CssProperties.TEXT_TRANSFORM, transform);
    }

    /**
     * Set white-space property.
     */
    public setWhiteSpace(whiteSpace: string): this {
        return this.setCSS(CssProperties.WHITE_SPACE, whiteSpace);
    }

    // =========================================================================
    // Content Manipulation
    // =========================================================================

    /**
     * Set inner text.
     */
    public setText(text: string): this {
        this._jqueryElement.text(text);
        return this;
    }

    /**
     * Get inner text.
     */
    public getText(): string {
        return this._jqueryElement.text();
    }

    /**
     * Set inner HTML.
     */
    public setHTML(html: string): this {
        this._jqueryElement.html(html);
        return this;
    }

    /**
     * Get inner HTML.
     */
    public getHTML(): string {
        return this._jqueryElement.html();
    }

    /**
     * Get inner HTML (Deprecated: use getHTML() instead).
     */
    public get getHtml(): string {
        return this._jqueryElement.html();
    }

    // =========================================================================
    // Attributes & State
    // =========================================================================

    /**
     * Set visibility (show/hide).
     */
    public setVisible(visible: boolean): this {
        visible ? this._jqueryElement.show() : this._jqueryElement.hide();
        return this;
    }

    /**
     * Enable or disable the element.
     */
    public setEnabled(enabled: boolean): this {
        this._jqueryElement.prop('disabled', !enabled);
        return this;
    }

    /**
     * Set cursor style.
     */
    public setCursor(cursor: string): this {
        return this.setCSS(CssProperties.CURSOR, cursor);
    }

    /**
     * Set an HTML attribute.
     */
    public setAttribute(attribute: string, value: string | number): this {
        this._jqueryElement.attr(attribute, value);
        return this;
    }

    /**
     * Get an HTML attribute value.
     */
    public getAttribute(attribute: string): string | undefined {
        return this._jqueryElement.attr(attribute);
    }

    /**
     * Remove an HTML attribute.
     */
    public removeAttribute(attribute: string): this {
        this._jqueryElement.removeAttr(attribute);
        return this;
    }

    // =========================================================================
    // Events
    // =========================================================================

    /**
     * Add an event listener.
     */
    public on(
        event: string,
        handler: (event: JQuery.TriggeredEvent) => void
    ): this {
        this._jqueryElement.on(event, handler);
        return this;
    }

    /**
     * Remove an event listener.
     */
    public off(
        event: string,
        handler?: (event: JQuery.TriggeredEvent) => void
    ): this {
        this._jqueryElement.off(event, handler);
        return this;
    }

    // =========================================================================
    // Hierarchy
    // =========================================================================

    /**
     * Add a child component to this component.
     * Takes TSSwingElement, NOT TSSwingBase, preventing TSMainPanel from being added if it doesn't extend TSSwingElement.
     */
    public add(component: TawtElement | JQuery | HTMLElement | string): this {
        component instanceof TawtBase
            ? this._jqueryElement.append(component.jqueryElement)
            : this._jqueryElement.append(component as any);
        return this;
    }
}

export class TawtElement extends TawtBase {
    /**
     * Set the element ID.
     */
    public setID(id: string): this {
        this._jqueryElement.attr('id', id);
        return this;
    }

    /**
     * Add a CSS class.
     */
    public addClass(className: string): this {
        this._jqueryElement.addClass(className);
        return this;
    }

    /**
     * Remove a CSS class.
     */
    public removeClass(className: string): this {
        this._jqueryElement.removeClass(className);
        return this;
    }
}

import { MAIN } from './TawtTagNames';

export class TawtMainPanel extends TawtBase {
    constructor() {
        super(MAIN);
    }
}
