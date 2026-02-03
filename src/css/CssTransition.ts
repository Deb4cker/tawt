import { CssTimingFunction } from './CssProperties';

/**
 * Helper to generate a CSS transition string.
 * Usage: style.transition = transition(CssProperties.ALL, 0.3, CssTimingFunction.EASE);
 * 
 * @param property The CSS property to animate (e.g. 'all', 'opacity', 'width').
 * @param duration The duration in seconds (if number) or string (e.g. '300ms').
 * @param timingFunction The timing function (e.g. 'ease', 'linear').
 * @param delay Optional delay in seconds (if number) or string.
 */
export function transition(
    property: string,
    duration: number | string,
    timingFunction: CssTimingFunction | string = CssTimingFunction.EASE,
    delay?: number | string
): string {
    const dur = typeof duration === 'number' ? `${duration}s` : duration;
    let result = `${property} ${dur} ${timingFunction}`;

    if (delay !== undefined) {
        const del = typeof delay === 'number' ? `${delay}s` : delay;
        result += ` ${del}`;
    }

    return result;
}

/**
 * Namespace to group generic transition utilities if needed.
 */
export class CssTransition {
    // Just a namespace for future explicit static methods if requested.
    // The user primarily asked for `transition(...)`.
}
