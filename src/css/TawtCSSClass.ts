import { TawtStyleRegistry } from './TawtStyleRegistry';
import { TawtBaseCSS } from './TawtBaseCSS';

/**
 * Represents a set of CSS styles that can be applied to TawtElements via a class.
 */
export class TawtCSSClass extends TawtBaseCSS {
    private static _autoIdCounter = 0;
    private _className: string;

    public get className(): string {
        return this._className;
    }

    constructor(
        className?: string,
    ) {
        super();
        if (className) {
            this._className = className;
            return;
        }

        this._className = `tawt-cls-${TawtCSSClass._autoIdCounter++}`;
    }

    /**
     * Compiles the current properties into a CSS rule and injects it into the DOM.
     */
    public ensureInjected(): void {
        const props = this.getValidProperties();
        const rules = Object.entries(props)
            .map(([prop, val]) => `${prop}: ${val}`)
            .join('; ');

        if (rules) {
            TawtStyleRegistry.getInstance().inject(this._className, rules);
        }
    }
}
