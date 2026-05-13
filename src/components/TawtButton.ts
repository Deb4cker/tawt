import { Mouse, TawtElement } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';
import type { IButtonShape } from './TawtButtonShape';
import {
    SquareShape,
    RoundedShape,
    PillShape,
    CircleShape,
} from './TawtButtonShape';

export class TawtButton extends TawtElement {
    constructor(
        text?: string,
        onClick?: (e: any) => void,
        cssClass?: TawtCSSClass,
        id?: string,
        shape?: IButtonShape
    ) {
        super(TagNames.BUTTON, cssClass, id);

        // Apply sensible base styles so the button looks like a button out of the box.
        if (!cssClass) {
            this.setCSS('cursor', 'pointer')
                .setCSS('border', 'none')
                .setCSS('outline', 'none')
                .setCSS('font-family', 'inherit')
                .setCSS('font-size', '16px')
                .setCSS('font-weight', '600')
                .setCSS('padding', '14px 32px')
                .setCSS('background-color', '#4f46e5')
                .setCSS('color', '#ffffff')
                .setCSS('line-height', '1')
                .setCSS('white-space', 'nowrap')
                .setCSS('width', 'fit-content')
                .setCSS('transition', 'opacity 0.15s ease, transform 0.1s ease')
                .setBorderRadius(6);

            this.on(Mouse.ENTER, (e) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.9';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
            });
            this.on(Mouse.LEAVE, (e) => {
                (e.currentTarget as HTMLElement).style.opacity = '1';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            });
        }

        this.setText(text ?? '');

        if (onClick) {
            this.onClick(onClick);
        }

        if (shape) {
            this.setShape(shape);
        }
    }

    /**
     * Sets the visual shape of the button by delegating to an `IButtonShape` implementation.
     *
     * @example
     * // Built-in shapes
     * button.setShape(new PillShape());
     * button.setShape(new CircleShape());
     *
     * // Custom shape
     * button.setShape({ apply: (btn) => btn.setBorderRadius('30% 70%') });
     */
    public setShape(shape: IButtonShape): this {
        shape.apply(this);
        return this;
    }

    public onClick(handler: (e: any) => void): this {
        this.on(Mouse.CLICK, handler);
        return this;
    }
}

/**
 * A button with slightly rounded corners.
 */
export class RoundedButton extends TawtButton {
    constructor(text?: string, onClick?: (e: any) => void, cssClass?: TawtCSSClass, id?: string) {
        super(text, onClick, cssClass, id, new RoundedShape());
    }
}

/**
 * A button with fully rounded sides (capsule style).
 */
export class PillButton extends TawtButton {
    constructor(text?: string, onClick?: (e: any) => void, cssClass?: TawtCSSClass, id?: string) {
        super(text, onClick, cssClass, id, new PillShape());
    }
}

/**
 * A button with sharp square corners.
 */
export class SquareButton extends TawtButton {
    constructor(text?: string, onClick?: (e: any) => void, cssClass?: TawtCSSClass, id?: string) {
        super(text, onClick, cssClass, id, new SquareShape());
    }
}

/**
 * A perfectly circular button.
 * Set an equal width and height for best results.
 */
export class CircleButton extends TawtButton {
    constructor(text?: string, onClick?: (e: any) => void, cssClass?: TawtCSSClass, id?: string) {
        super(text, onClick, cssClass, id, new CircleShape());
    }
}
