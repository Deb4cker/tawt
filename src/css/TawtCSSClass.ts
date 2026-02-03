import { TawtStyleRegistry } from './TawtStyleRegistry';
import { TawtBaseCSS } from './TawtBaseCSS';

/**
 * Represents a set of CSS styles that can be applied to TawtElements via a class.
 */
export class TawtCSSClass extends TawtBaseCSS {
    private static _autoIdCounter = 0;
    private _className: string;
    private _cachedRules: string | null = null;
    private _isDirty: boolean = true;

    public get className(): string {
        return this._className;
    }

    constructor(className?: string) {
        super();
        if (className) {
            this._className = className;
            return;
        }

        this._className = `tawt-cls-${TawtCSSClass._autoIdCounter++}`;
    }

    /**
     * Invalidate cache when property changes.
     */
    protected onPropertyChange(
        _property: string,
        _value: string | number | undefined
    ): void {
        this._isDirty = true;
        this._cachedRules = null;
    }

    /**
     * Compiles the current properties into a CSS rule and injects it into the DOM.
     * Uses caching to avoid regenerating strings if no properties changed.
     */
    public ensureInjected(): void {
        // If not dirty and we have a cache, try injecting existing rules (Registry handles deduplication)
        if (!this._isDirty && this._cachedRules !== null) {
            if (this._cachedRules) {
                TawtStyleRegistry.getInstance().inject(
                    this._className,
                    this._cachedRules
                );
            }
            return;
        }

        const props = this.getValidProperties();
        const rules = Object.entries(props)
            .map(([prop, val]) => `${prop}: ${val}`)
            .join('; ');

        this._cachedRules = rules;
        this._isDirty = false;

        if (rules) {
            TawtStyleRegistry.getInstance().inject(this._className, rules);
        }
    }
}
