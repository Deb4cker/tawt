import { TawtButton } from './TawtButton';

/**
 * Interface that defines how a button shape is applied.
 * Implement this to create custom button shapes.
 *
 * @example
 * class StarShape implements IButtonShape {
 *     apply(button: TawtButton): void {
 *         button.setCSS('clip-path', 'polygon(50% 0%, ...')
 *               .setPadding(10, 20, 10, 20);
 *     }
 * }
 */
export interface IButtonShape {
    apply(button: TawtButton): void;
}

/**
 * Sharp corners (border-radius: 0).
 */
export class SquareShape implements IButtonShape {
    apply(button: TawtButton): void {
        button.setBorderRadius(0);
    }
}

/**
 * Slightly rounded corners — the classic button look.
 * Sits between SquareShape (sharp) and PillShape (fully rounded).
 */
export class RoundedShape implements IButtonShape {
    apply(button: TawtButton): void {
        button.setBorderRadius(14);
    }
}

/**
 * Fully rounded sides (pill / capsule style).
 */
export class PillShape implements IButtonShape {
    apply(button: TawtButton): void {
        button
            .setBorderRadius(9999)
            .setPadding(8, 24, 8, 24);
    }
}

/**
 * Perfect circle. Set an equal width and height on the button.
 */
export class CircleShape implements IButtonShape {
    apply(button: TawtButton): void {
        button
            .setBorderRadius('50%')
            .setCSS('aspect-ratio', '1/1')
            .setPadding(0)
            .setDisplay('flex' as any)
            .setJustifyContent('center')
            .setAlignItems('center');
    }
}
