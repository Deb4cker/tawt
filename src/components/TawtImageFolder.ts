import { TawtImage } from './TawtImage';

/**
 * Manages access to images in a specific folder.
 * Supports array-like access if a file list is provided.
 */
export class TawtImageFolder {
    private basePath: string;
    private files: string[];

    /**
     * @param basePath The directory path (e.g. 'src/images').
     * @param files Optional list of filenames. If provided, enables array index access (e.g. folder[0]).
     */
    constructor(basePath: string, files: string[] = []) {
        // Limitation: Browser cannot check synchronous filesystem existence.
        // We trust the provided path.
        this.basePath = basePath;
        if (!basePath.endsWith('/')) {
            this.basePath += '/';
        }
        this.files = files.sort(); // Alphabetical order as requested

        // Return a Proxy to allow array-like access (folder[0])
        return new Proxy(this, {
            get: (target, prop) => {
                // If accessing an index (number or string number)
                if (typeof prop === 'string' && !isNaN(Number(prop))) {
                    const index = Number(prop);
                    if (index >= 0 && index < target.files.length) {
                        return target.get(target.files[index]);
                    }
                }

                // Default behavior for other properties (get, add, etc)
                // @ts-ignore
                return target[prop];
            },
        });
    }

    /**
     * Returns a new TawtImage instance for the given filename.
     */
    public get(filename: string): TawtImage {
        return new TawtImage(this.basePath + filename);
    }
}
