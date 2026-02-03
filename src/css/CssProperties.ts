export const CssProperties = {
    DISPLAY: 'display',
    POSITION: 'position',
    TOP: 'top',
    RIGHT: 'right',
    BOTTOM: 'bottom',
    LEFT: 'left',
    WIDTH: 'width',
    HEIGHT: 'height',
    MARGIN: 'margin',
    PADDING: 'padding',
    BORDER: 'border',
    BORDER_COLOR: 'border-color',
    BORDER_STYLE: 'border-style',
    BORDER_WIDTH: 'border-width',
    BORDER_RADIUS: 'border-radius',
    FLEX: 'flex',
    FLEX_DIRECTION: 'flex-direction',
    FLEX_WRAP: 'flex-wrap',
    JUSTIFY_CONTENT: 'justify-content',
    ALIGN_ITEMS: 'align-items',
    ALIGN_SELF: 'align-self',
    JUSTIFY_SELF: 'justify-self',
    JUSTIFY_ITEMS: 'justify-items',
    ALIGN_CONTENT: 'align-content',
    FLEX_GROW: 'flex-grow',
    FLEX_SHRINK: 'flex-shrink',
    FLEX_BASIS: 'flex-basis',
    ORDER: 'order',
    COLOR: 'color',
    BACKGROUND_COLOR: 'background-color',
    FONT_SIZE: 'font-size',
    FONT_WEIGHT: 'font-weight',
    FONT_FAMILY: 'font-family',
    TEXT: 'text',
    TEXT_ALIGN: 'text-align',
    TEXT_DECORATION: 'text-decoration',
    TEXT_TRANSFORM: 'text-transform',
    WHITE_SPACE: 'white-space',
    CURSOR: 'cursor',
    GAP: 'gap',
    BOX_SIZING: 'box-sizing',
    OVERFLOW: 'overflow',
} as const;

export type CssProperties = (typeof CssProperties)[keyof typeof CssProperties];

export const CssDisplay = {
    FLEX: 'flex',
    BLOCK: 'block',
    INLINE: 'inline',
    INLINE_BLOCK: 'inline-block',
    GRID: 'grid',
    NONE: 'none',
    TABLE: 'table',
    CONTENTS: 'contents',
} as const;
export type CssDisplay = (typeof CssDisplay)[keyof typeof CssDisplay];

export const CssPosition = {
    STATIC: 'static',
    RELATIVE: 'relative',
    ABSOLUTE: 'absolute',
    FIXED: 'fixed',
    STICKY: 'sticky',
} as const;
export type CssPosition = (typeof CssPosition)[keyof typeof CssPosition];

export const CssOverflow = {
    VISIBLE: 'visible',
    HIDDEN: 'hidden',
    SCROLL: 'scroll',
    AUTO: 'auto',
} as const;
export type CssOverflow = (typeof CssOverflow)[keyof typeof CssOverflow];

export const CssBoxSizing = {
    CONTENT_BOX: 'content-box',
    BORDER_BOX: 'border-box',
} as const;
export type CssBoxSizing = (typeof CssBoxSizing)[keyof typeof CssBoxSizing];

export const CssFlexDirection = {
    ROW: 'row',
    ROW_REVERSE: 'row-reverse',
    COLUMN: 'column',
    COLUMN_REVERSE: 'column-reverse',
} as const;
export type CssFlexDirection =
    (typeof CssFlexDirection)[keyof typeof CssFlexDirection];

export const CssFlexWrap = {
    NO_WRAP: 'nowrap',
    WRAP: 'wrap',
    WRAP_REVERSE: 'wrap-reverse',
} as const;
export type CssFlexWrap = (typeof CssFlexWrap)[keyof typeof CssFlexWrap];

export const CssJustify = {
    START: 'flex-start',
    END: 'flex-end',
    CENTER: 'center',
    SPACE_BETWEEN: 'space-between',
    SPACE_AROUND: 'space-around',
    SPACE_EVENLY: 'space-evenly',
} as const;
export type CssJustify = (typeof CssJustify)[keyof typeof CssJustify];

export const CssAlign = {
    STRETCH: 'stretch',
    START: 'flex-start',
    END: 'flex-end',
    CENTER: 'center',
    BASELINE: 'baseline',
} as const;
export type CssAlign = (typeof CssAlign)[keyof typeof CssAlign];

export const CssTextAlign = {
    LEFT: 'left',
    RIGHT: 'right',
    CENTER: 'center',
    JUSTIFY: 'justify',
} as const;
export type CssTextAlign = (typeof CssTextAlign)[keyof typeof CssTextAlign];

export const CssFontWeight = {
    NORMAL: 'normal',
    BOLD: 'bold',
    BOLDER: 'bolder',
    LIGHTER: 'lighter',
    W100: '100',
    W200: '200',
    W300: '300',
    W400: '400',
    W500: '500',
    W600: '600',
    W700: '700',
    W800: '800',
    W900: '900',
} as const;
export type CssFontWeight =
    | (typeof CssFontWeight)[keyof typeof CssFontWeight]
    | string
    | number;

export const CssFontStyle = {
    NORMAL: 'normal',
    ITALIC: 'italic',
    OBLIQUE: 'oblique',
} as const;
export type CssFontStyle = (typeof CssFontStyle)[keyof typeof CssFontStyle];

export const CssTextDecoration = {
    NONE: 'none',
    UNDERLINE: 'underline',
    OVERLINE: 'overline',
    LINE_THROUGH: 'line-through',
} as const;
export type CssTextDecoration =
    (typeof CssTextDecoration)[keyof typeof CssTextDecoration];

export const CssTextTransform = {
    NONE: 'none',
    CAPITALIZE: 'capitalize',
    UPPERCASE: 'uppercase',
    LOWERCASE: 'lowercase',
} as const;
export type CssTextTransform =
    (typeof CssTextTransform)[keyof typeof CssTextTransform];

export const CssWhiteSpace = {
    NORMAL: 'normal',
    NO_WRAP: 'nowrap',
    PRE: 'pre',
    PRE_WRAP: 'pre-wrap',
} as const;
export type CssWhiteSpace = (typeof CssWhiteSpace)[keyof typeof CssWhiteSpace];

export const CssBorderStyle = {
    NONE: 'none',
    SOLID: 'solid',
    DASHED: 'dashed',
    DOTTED: 'dotted',
    DOUBLE: 'double',
    GROOVE: 'groove',
    RIDGE: 'ridge',
    INSET: 'inset',
    OUTSET: 'outset',
} as const;
export type CssBorderStyle =
    (typeof CssBorderStyle)[keyof typeof CssBorderStyle];

export const CssCursor = {
    AUTO: 'auto',
    DEFAULT: 'default',
    POINTER: 'pointer',
    TEXT: 'text',
    MOVE: 'move',
    NOT_ALLOWED: 'not-allowed',
    WAIT: 'wait',
    CROSSHAIR: 'crosshair',
    HELP: 'help',
} as const;
export type CssCursor = (typeof CssCursor)[keyof typeof CssCursor];

export const CssColors = {
    TRANSPARENT: 'transparent',
    CURRENT_COLOR: 'currentColor',
    BLACK: 'black',
    WHITE: 'white',
    RED: 'red',
    GREEN: 'green',
    BLUE: 'blue',
    YELLOW: 'yellow',
    GRAY: 'gray',
    ORANGE: 'orange',
    PURPLE: 'purple',
    CYAN: 'cyan',
    MAGENTA: 'magenta',
    LIGHT_GRAY: 'lightgray',
    DARK_GRAY: 'darkgray',
    DIM_GRAY: 'dimgray',
    GAINSBORO: 'gainsboro',
    WHITESMOKE: 'whitesmoke',
} as const;
export type CssColors = (typeof CssColors)[keyof typeof CssColors] | string;
