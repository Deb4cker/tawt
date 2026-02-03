import {
    CssProperties,
    CssAlign,
    CssDisplay,
    CssFlexDirection,
    CssJustify,
    CssMeasure,
    TawtCSSClass,
    TawtCSSId,
} from '../css';

/**
 * Base abstract class for all Tawt components.
 *
 * DESIGN NOTE:
 * This class wraps a native `HTMLElement`. It provides a fluent API similar to
 * Java Swing, abstracting away the direct DOM manipulation.
 *
 * INTERNAL USAGE:
 * Contributors should avoid accessing `_htmlElement` directly unless implementing
 * a new core feature that cannot be achieved via existing methods.
 */
export abstract class TawtBase {
    private static _uniqueIdCounter = 0;
    private static _idGenerator: (index: number) => string = (i) =>
        `tawt-uid-${i}`;

    /**
     * Configure the pattern used for auto-generated IDs.
     * @param generator A function that takes the current index and returns an ID string, OR a simple prefix string.
     */
    public static setAutoIdPattern(
        pattern: string | ((index: number) => string)
    ) {
        if (typeof pattern === 'string') {
            TawtBase._idGenerator = (i) => `${pattern}${i}`;
            return;
        }

        TawtBase._idGenerator = pattern;
    }

    /**
     * The underlying native DOM element.
     * Protected visibility allows subclasses (specific components) to manipulate it directly if needed.
     */
    protected _htmlElement: HTMLElement;

    /**
     * Create a new TawtBase.
     * @param tagName The HTML tag name to create (e.g. 'div', 'button').
     * @param cssClass Optional TawtCSSClass to apply.
     * @param id Optional custom ID. If not provided, an auto-ID will be generated.
     */
    constructor(tagName: string, cssClass?: TawtCSSClass, id?: string) {
        this._htmlElement = document.createElement(tagName);
        if (cssClass) {
            this.applyCSSClass(cssClass);
        }

        if (id) {
            this._htmlElement.id = id;
        }

        // Auto-assign ID if not present
        if (!this._htmlElement.id) {
            this._htmlElement.id = TawtBase._idGenerator(
                TawtBase._uniqueIdCounter++
            );
        }

        this.init();
    }

    /**
     * Lifecycle method called after the constructor (and ID generation) is complete.
     * Override this method to initialize your component's UI, add children, or set up events.
     * This avoids cluttering the constructor.
     */
    protected init(): void {
        // No-op by default
    }

    /**
     * Applies a set of CSS properties defined in a `TawtCSSClass` object.
     *
     * @param cssClass The TawtCSSClass instance containing style definitions.
     * @returns this instance for method chaining.
     *
     * IMPLEMENTATION DETAIL:
     * Iterates over valid properties in the TawtCSSClass and applies them via `setCSS`.
     */
    public applyCSSClass(cssClass: TawtCSSClass): this {
        cssClass.ensureInjected();
        this._htmlElement.className = cssClass.className;
        return this;
    }

    /**
     * Applies a set of CSS properties defined in a `TawtCSSId` object.
     * This sets the element's ID to match the style's ID.
     */
    public applyCSSId(cssId: TawtCSSId): this {
        this.setId(cssId.id);
        cssId.ensureInjected();
        return this;
    }

    /**
     * Set the element's ID.
     */
    public setId(id: string): this {
        this._htmlElement.id = id;
        return this;
    }

    /**
     * Get the element's ID.
     */
    public getId(): string {
        return this._htmlElement.id;
    }

    // =========================================================================
    // Accessors
    // =========================================================================

    /**
     * Exposes the underlying `HTMLElement` for cases where direct DOM access is required.
     *
     * CAUTION:
     * Direct manipulation of this element may bypass Tawt's internal state tracking consistent logic.
     * Use with care.
     */
    public get htmlElement(): HTMLElement {
        return this._htmlElement;
    }

    // =========================================================================
    // General CSS Access methods
    // =========================================================================

    /**
     * Sets a single CSS property on the element.
     *
     * @param property The CSS property name (kebab-case preferred, e.g., 'background-color').
     * @param value The value to apply.
     *
     * NOTE:
     * Uses `style.setProperty` to ensure compatibility and correct handling of priority (though priority is not currently exposed).
     */
    public setCSS(property: string, value: string | number): this {
        this._htmlElement.style.setProperty(property, String(value));
        return this;
    }

    /**
     * Get a CSS property value.
     * @param property The CSS property name.
     * @returns The value of the property.
     */
    public getCSS(property: string): string {
        return this._htmlElement.style.getPropertyValue(property);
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
    /**
     * Set padding (internal spacing).
     */
    public setPadding(padding: string | number): this;
    public setPadding(padding: number, unit: CssMeasure): this;
    public setPadding(
        top: number,
        right: number,
        bottom: number,
        left: number,
        unit?: CssMeasure
    ): this;
    public setPadding(
        arg1: string | number,
        arg2?: CssMeasure | number,
        arg3?: number,
        arg4?: number,
        unit?: CssMeasure
    ): this {
        if (
            typeof arg1 === 'number' &&
            typeof arg2 === 'number' &&
            typeof arg3 === 'number' &&
            typeof arg4 === 'number'
        ) {
            const u = unit || CssMeasure.PX;
            return this.setCSS(
                CssProperties.PADDING,
                `${arg1}${u} ${arg2}${u} ${arg3}${u} ${arg4}${u}`
            );
        }

        const value =
            arg2 && Object.values(CssMeasure).includes(arg2 as CssMeasure)
                ? `${arg1}${arg2}`
                : arg1;
        return this.setCSS(CssProperties.PADDING, value);
    }

    /**
     * Set margin (external spacing).
     */
    /**
     * Set margin (external spacing).
     */
    public setMargin(margin: string | number): this;
    public setMargin(margin: number, unit: CssMeasure): this;
    public setMargin(
        top: number,
        right: number,
        bottom: number,
        left: number,
        unit?: CssMeasure
    ): this;
    public setMargin(
        arg1: string | number,
        arg2?: CssMeasure | number,
        arg3?: number,
        arg4?: number,
        unit?: CssMeasure
    ): this {
        if (
            typeof arg1 === 'number' &&
            typeof arg2 === 'number' &&
            typeof arg3 === 'number' &&
            typeof arg4 === 'number'
        ) {
            const u = unit || CssMeasure.PX;
            return this.setCSS(
                CssProperties.MARGIN,
                `${arg1}${u} ${arg2}${u} ${arg3}${u} ${arg4}${u}`
            );
        }

        const value =
            arg2 && Object.values(CssMeasure).includes(arg2 as CssMeasure)
                ? `${arg1}${arg2}`
                : arg1;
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
        this._htmlElement.textContent = text;
        return this;
    }

    /**
     * Get inner text.
     */
    public getText(): string {
        return this._htmlElement.textContent || '';
    }

    /**
     * Set inner HTML.
     */
    public setHTML(html: string): this {
        this._htmlElement.innerHTML = html;
        return this;
    }

    /**
     * Get inner HTML.
     */
    public getHTML(): string {
        return this._htmlElement.innerHTML;
    }

    /**
     * Get inner HTML (Deprecated: use getHTML() instead).
     */
    public get getHtml(): string {
        return this._htmlElement.innerHTML;
    }

    // =========================================================================
    // Debugging / Output
    // =========================================================================

    /**
     * Get the outer HTML of the element.
     */
    public getOuterHTML(): string {
        return this._htmlElement.outerHTML;
    }

    /**
     * Returns a pretty-printed (indented) string representation of the component's HTML.
     * Useful for debugging or generating static snapshots.
     */
    public getFormattedHTML(): string {
        return this.formatNode(this._htmlElement, 0);
    }

    private formatNode(node: Node, level: number): string {
        const indent = '  '.repeat(level);

        if (node.nodeType === Node.TEXT_NODE) {
            const text = (node.textContent || '').trim();
            return text ? `${indent}${text}` : '';
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
            const element = node as HTMLElement;
            const tagName = element.tagName.toLowerCase();
            const attributes = Array.from(element.attributes)
                .map((attr) => `${attr.name}="${attr.value}"`)
                .join(' ');

            const startTag = attributes
                ? `<${tagName} ${attributes}>`
                : `<${tagName}>`;
            const childNodes = Array.from(element.childNodes);

            if (childNodes.length === 0) {
                return `${indent}${startTag}</${tagName}>`;
            }

            const childrenHTML = childNodes
                .map((child) => this.formatNode(child, level + 1))
                .filter((s) => s.length > 0)
                .join('\n');

            return `${indent}${startTag}\n${childrenHTML}\n${indent}</${tagName}>`;
        }

        return '';
    }

    // =========================================================================
    // Attributes & State
    // =========================================================================

    /**
     * Set visibility (show/hide).
     */
    public setVisible(visible: boolean): this {
        this._htmlElement.style.display = visible ? '' : 'none';
        return this;
    }

    /**
     * Enable or disable the element.
     */
    public setEnabled(enabled: boolean): this {
        if (enabled) {
            this._htmlElement.removeAttribute('disabled');
            return this;
        }

        this._htmlElement.setAttribute('disabled', 'disabled');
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
        this._htmlElement.setAttribute(attribute, String(value));
        return this;
    }

    /**
     * Get an HTML attribute value.
     */
    public getAttribute(attribute: string): string | undefined {
        return this._htmlElement.getAttribute(attribute) || undefined;
    }

    /**
     * Remove an HTML attribute.
     */
    public removeAttribute(attribute: string): this {
        this._htmlElement.removeAttribute(attribute);
        return this;
    }

    // =========================================================================
    // Events
    // =========================================================================

    /**
     * Add an event listener.
     */
    public on(event: string, handler: (event: Event) => void): this {
        this._htmlElement.addEventListener(event, handler);
        return this;
    }

    /**
     * Remove an event listener.
     */
    public off(event: string, handler?: (event: Event) => void): this {
        if (handler) {
            this._htmlElement.removeEventListener(event, handler);
        }
        // Note: Without handler, removeEventListener doesn't work like jQuery's .off().
        // Native DOM requires the specific handler instance to remove it.
        // For strict compatibility we'd need to store handlers, but for now we follow native behavior.
        return this;
    }

    // =========================================================================
    // Hierarchy
    // =========================================================================

    /**
     * Add a child component to this component.
     */
    public add(component: TawtElement | HTMLElement | string): this {
        if (component instanceof TawtBase) {
            this._htmlElement.appendChild(component.htmlElement);
            return this;
        }

        if (component instanceof HTMLElement) {
            this._htmlElement.appendChild(component);
            return this;
        }

        this._htmlElement.appendChild(
            document.createTextNode(String(component))
        );
        return this;
    }

    // =========================================================================
    // Mounting
    // =========================================================================

    /**
     * Mounts the component to the DOM.
     * @param destination Selector string (e.g. '#app', 'body') or HTMLElement. Defaults to 'body'.
     */
    public mount(destination: string | HTMLElement = 'body'): this {
        const target =
            typeof destination === 'string'
                ? document.querySelector(destination)
                : destination;

        if (!target) {
            throw new Error(
                `Tawt: Target element not found for selector "${destination}"`
            );
        }

        target.appendChild(this._htmlElement);
        return this;
    }
}

export class TawtElement extends TawtBase {
    /**
     * Set the element ID.
     */
    public setID(id: string): this {
        this._htmlElement.id = id;
        return this;
    }

    /**
     * Add a CSS class.
     */
    public addClass(className: string): this {
        this._htmlElement.classList.add(className);
        return this;
    }

    /**
     * Remove a CSS class.
     */
    public removeClass(className: string): this {
        this._htmlElement.classList.remove(className);
        return this;
    }
}
