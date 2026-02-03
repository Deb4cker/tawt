export const Mouse = {
    CLICK: 'click',
    DBL_CLICK: 'dblclick',
    MOUSE_DOWN: 'mousedown',
    MOUSE_UP: 'mouseup',
    MOUSE_OVER: 'mouseover',
    MOUSE_OUT: 'mouseout',
    MOUSE_MOVE: 'mousemove',
    ENTER: 'mouseenter',
    LEAVE: 'mouseleave',
    CONTEXT_MENU: 'contextmenu',
} as const;

export type Mouse = (typeof Mouse)[keyof typeof Mouse];
