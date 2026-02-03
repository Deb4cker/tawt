import { TawtBaseCSS } from './TawtBaseCSS';
import { TawtStyleRegistry } from './TawtStyleRegistry';

/**
 * Represents a set of CSS styles that can be applied to a specific TawtElement via ID.
 */
export class TawtCSSId extends TawtBaseCSS {
    private _id: string;

    /**
     * @param id The ID to target. If not provided, one cannot be auto-generated fruitfully 
     *           without knowing the element's ID, so it is required or must be synced.
     *           However, usually you create this for a specific ID you have in mind.
     */
    constructor(id: string) {
        super();
        this._id = id;
    }

    public get id(): string {
        return this._id;
    }

    /**
     * Compiles properties and injects as an ID selector (#id { ... }).
     */
    public ensureInjected(): void {
        const props = this.getValidProperties();
        const rules = Object.entries(props)
            .map(([prop, val]) => `${prop}: ${val}`)
            .join('; ');

        if (rules) {
            // We use 'inject' but we need to tell registry it's an ID. 
            // Registry needs an update to support generic selectors or a specific method.
            // For now, let's overload inject or create injectId in registry.
            TawtStyleRegistry.getInstance().injectId(this._id, rules);
        }
    }
}
