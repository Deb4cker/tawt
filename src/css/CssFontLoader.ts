import { TawtStyleRegistry } from './TawtStyleRegistry';

/**
 * Utility for loading external fonts via CSS imports.
 */
export class CssFontLoader {
    /**
     * Loads a font by URL using @import.
     * @param url The full URL of the font (e.g., from Google Fonts).
     */
    public static load(url: string): void {
        TawtStyleRegistry.getInstance().injectImport(url);
    }

    /**
     * Helper to load a Google Font by family name.
     * @param family The font family name (e.g., "Inter", "Roboto").
     * @param weights Optional array of weights (e.g., [400, 700]). Defaults to 400.
     */
    public static loadGoogleFont(
        family: string,
        weights: number[] = [400]
    ): void {
        const familyParam = family.replace(/ /g, '+');
        const weightParam = weights.join(';');
        const url = `https://fonts.googleapis.com/css2?family=${familyParam}:wght@${weightParam}&display=swap`;
        this.loadViaLink(url);
    }

    /**
     * Loads a font by injecting a <link> tag into the head.
     * This is often more performant than @import as it allows parallel downloads.
     * @param url The full URL of the font CSS.
     */
    /**
     * Loads a font by injecting a <link> tag into the head.
     * This is often more performant than @import as it allows parallel downloads.
     * @param url The full URL of the font CSS.
     */
    public static loadViaLink(url: string): void {
        const linkId = `tawt-font-${CssFontLoader.hashCode(url)}`;
        if (typeof document !== 'undefined' && document.getElementById(linkId))
            return;

        if (typeof document !== 'undefined') {
            const link = document.createElement('link');
            link.id = linkId;
            link.rel = 'stylesheet';
            link.href = url;
            document.head.appendChild(link);
        }
    }

    private static hashCode(str: string): number {
        let hash = 0,
            i,
            chr;
        if (str.length === 0) return hash;
        for (i = 0; i < str.length; i++) {
            chr = str.charCodeAt(i);
            hash = (hash << 5) - hash + chr;
            hash |= 0;
        }
        return hash;
    }
}
