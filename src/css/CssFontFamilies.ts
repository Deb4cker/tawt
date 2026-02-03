export const FontFamilies = Object.freeze({
    System: Object.freeze({
        DEFAULT:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    }),

    Arial: Object.freeze({
        STANDARD: 'Arial, Helvetica, sans-serif',
        BLACK: '"Arial Black", Gadget, sans-serif',
    }),

    Verdana: Object.freeze({
        STANDARD: 'Verdana, Geneva, sans-serif',
    }),

    Tahoma: Object.freeze({
        STANDARD: 'Tahoma, Geneva, sans-serif',
    }),

    Trebuchet: Object.freeze({
        MS: '"Trebuchet MS", "Lucida Sans Unicode", "Lucida Grande", "Lucida Sans", Arial, sans-serif',
    }),

    TimesNewRoman: Object.freeze({
        STANDARD: '"Times New Roman", Times, serif',
    }),

    Georgia: Object.freeze({
        STANDARD: 'Georgia, serif',
    }),

    Palatino: Object.freeze({
        LINOTYPE: '"Palatino Linotype", "Book Antiqua", Palatino, serif',
    }),

    Courier: Object.freeze({
        NEW: '"Courier New", Courier, monospace',
    }),

    Consolas: Object.freeze({
        STANDARD: 'Consolas, Monaco, monospace',
    }),

    ComicSans: Object.freeze({
        COMIC_SANS_MS: '"Comic Sans MS", "Comic Sans", cursive',
    }),

    Impact: Object.freeze({
        STANDARD: 'Impact, Charcoal, sans-serif',
    }),

    Inter: Object.freeze({
        STANDARD: "'Inter', sans-serif",
    }),
} as const);

type ValueOf<T> = T[keyof T];
export type FontFamilies = ValueOf<{
    [K in keyof typeof FontFamilies]: ValueOf<(typeof FontFamilies)[K]>;
}>;
