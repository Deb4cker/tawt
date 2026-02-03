import * as TagNames from './TagNames';

// Helper to query elements
/**
 * Internal helper to query DOM elements by tag name.
 *
 * @param tag The HTML tag name to search for.
 * @param index The index of the element in the result list (default 0).
 * @returns The found HTMLElement.
 * @throws Error if the element is not found at the specified index.
 */
function query(tag: string, index: number): HTMLElement {
    const elements = document.getElementsByTagName(tag);
    const element = elements[index];
    if (!element) {
        throw new Error(`Element <${tag}> not found at index ${index}`);
    }
    return element as HTMLElement;
}

export function main(index = 0) {
    return query(TagNames.MAIN, index);
}
export function body(index = 0) {
    return query(TagNames.BODY, index);
}
export function head(index = 0) {
    return query(TagNames.HEAD, index);
}
export function title(index = 0) {
    return query(TagNames.TITLE, index);
}
export function meta(index = 0) {
    return query(TagNames.META, index);
}
export function link(index = 0) {
    return query(TagNames.LINK, index);
}
export function style(index = 0) {
    return query(TagNames.STYLE, index);
}
export function script(index = 0) {
    return query(TagNames.SCRIPT, index);
}
export function base(index = 0) {
    return query(TagNames.BASE, index);
}

export function div(index = 0) {
    return query(TagNames.DIV, index);
}
export function section(index = 0) {
    return query(TagNames.SECTION, index);
}
export function article(index = 0) {
    return query(TagNames.ARTICLE, index);
}
export function nav(index = 0) {
    return query(TagNames.NAV, index);
}
export function aside(index = 0) {
    return query(TagNames.ASIDE, index);
}
export function header(index = 0) {
    return query(TagNames.HEADER, index);
}
export function footer(index = 0) {
    return query(TagNames.FOOTER, index);
}

export function h1(index = 0) {
    return query(TagNames.H1, index);
}
export function h2(index = 0) {
    return query(TagNames.H2, index);
}
export function h3(index = 0) {
    return query(TagNames.H3, index);
}
export function h4(index = 0) {
    return query(TagNames.H4, index);
}
export function h5(index = 0) {
    return query(TagNames.H5, index);
}
export function h6(index = 0) {
    return query(TagNames.H6, index);
}

export function address(index = 0) {
    return query(TagNames.ADDRESS, index);
}
export function p(index = 0) {
    return query(TagNames.P, index);
}
export function hr(index = 0) {
    return query(TagNames.HR, index);
}
export function pre(index = 0) {
    return query(TagNames.PRE, index);
}
export function blockquote(index = 0) {
    return query(TagNames.BLOCKQUOTE, index);
}

export function ol(index = 0) {
    return query(TagNames.OL, index);
}
export function ul(index = 0) {
    return query(TagNames.UL, index);
}
export function li(index = 0) {
    return query(TagNames.LI, index);
}
export function dl(index = 0) {
    return query(TagNames.DL, index);
}
export function dt(index = 0) {
    return query(TagNames.DT, index);
}
export function dd(index = 0) {
    return query(TagNames.DD, index);
}

export function figure(index = 0) {
    return query(TagNames.FIGURE, index);
}
export function figcaption(index = 0) {
    return query(TagNames.FIGCAPTION, index);
}

export function a(index = 0) {
    return query(TagNames.A, index);
}
export function span(index = 0) {
    return query(TagNames.SPAN, index);
}
export function br(index = 0) {
    return query(TagNames.BR, index);
}
export function em(index = 0) {
    return query(TagNames.EM, index);
}
export function strong(index = 0) {
    return query(TagNames.STRONG, index);
}
export function small(index = 0) {
    return query(TagNames.SMALL, index);
}
export function s(index = 0) {
    return query(TagNames.S, index);
}
export function cite(index = 0) {
    return query(TagNames.CITE, index);
}
export function q(index = 0) {
    return query(TagNames.Q, index);
}
export function dfn(index = 0) {
    return query(TagNames.DFN, index);
}
export function abbr(index = 0) {
    return query(TagNames.ABBR, index);
}
export function data(index = 0) {
    return query(TagNames.DATA, index);
}
export function time(index = 0) {
    return query(TagNames.TIME, index);
}
export function code(index = 0) {
    return query(TagNames.CODE, index);
}
export function variable(index = 0) {
    return query(TagNames.VAR, index);
}
export function samp(index = 0) {
    return query(TagNames.SAMP, index);
}
export function kbd(index = 0) {
    return query(TagNames.KBD, index);
}
export function sub(index = 0) {
    return query(TagNames.SUB, index);
}
export function sup(index = 0) {
    return query(TagNames.SUP, index);
}
export function i(index = 0) {
    return query(TagNames.I, index);
}
export function b(index = 0) {
    return query(TagNames.B, index);
}
export function u(index = 0) {
    return query(TagNames.U, index);
}
export function mark(index = 0) {
    return query(TagNames.MARK, index);
}
export function ruby(index = 0) {
    return query(TagNames.RUBY, index);
}
export function rt(index = 0) {
    return query(TagNames.RT, index);
}
export function rp(index = 0) {
    return query(TagNames.RP, index);
}
export function bdi(index = 0) {
    return query(TagNames.BDI, index);
}
export function bdo(index = 0) {
    return query(TagNames.BDO, index);
}
export function wbr(index = 0) {
    return query(TagNames.WBR, index);
}

export function img(index = 0) {
    return query(TagNames.IMG, index);
}
export function iframe(index = 0) {
    return query(TagNames.IFRAME, index);
}
export function embed(index = 0) {
    return query(TagNames.EMBED, index);
}
export function object(index = 0) {
    return query(TagNames.OBJECT, index);
}
export function param(index = 0) {
    return query(TagNames.PARAM, index);
}
export function video(index = 0) {
    return query(TagNames.VIDEO, index);
}
export function audio(index = 0) {
    return query(TagNames.AUDIO, index);
}
export function source(index = 0) {
    return query(TagNames.SOURCE, index);
}
export function track(index = 0) {
    return query(TagNames.TRACK, index);
}

export function canvas(index = 0) {
    return query(TagNames.CANVAS, index);
}
export function map(index = 0) {
    return query(TagNames.MAP, index);
}
export function area(index = 0) {
    return query(TagNames.AREA, index);
}
export function svg(index = 0) {
    return query(TagNames.SVG, index);
}
export function math(index = 0) {
    return query(TagNames.MATH, index);
}

export function table(index = 0) {
    return query(TagNames.TABLE, index);
}
export function caption(index = 0) {
    return query(TagNames.CAPTION, index);
}
export function colgroup(index = 0) {
    return query(TagNames.COLGROUP, index);
}
export function col(index = 0) {
    return query(TagNames.COL, index);
}
export function tbody(index = 0) {
    return query(TagNames.TBODY, index);
}
export function thead(index = 0) {
    return query(TagNames.THEAD, index);
}
export function tfoot(index = 0) {
    return query(TagNames.TFOOT, index);
}
export function tr(index = 0) {
    return query(TagNames.TR, index);
}
export function td(index = 0) {
    return query(TagNames.TD, index);
}
export function th(index = 0) {
    return query(TagNames.TH, index);
}

export function form(index = 0) {
    return query(TagNames.FORM, index);
}
export function label(index = 0) {
    return query(TagNames.LABEL, index);
}
export function input(index = 0) {
    return query(TagNames.INPUT, index);
}
export function button(index = 0) {
    return query(TagNames.BUTTON, index);
}
export function select(index = 0) {
    return query(TagNames.SELECT, index);
}
export function datalist(index = 0) {
    return query(TagNames.DATALIST, index);
}
export function optgroup(index = 0) {
    return query(TagNames.OPTGROUP, index);
}
export function option(index = 0) {
    return query(TagNames.OPTION, index);
}
export function textarea(index = 0) {
    return query(TagNames.TEXTAREA, index);
}
export function keygen(index = 0) {
    return query(TagNames.KEYGEN, index);
}
export function output(index = 0) {
    return query(TagNames.OUTPUT, index);
}
export function progress(index = 0) {
    return query(TagNames.PROGRESS, index);
}
export function meter(index = 0) {
    return query(TagNames.METER, index);
}
export function fieldset(index = 0) {
    return query(TagNames.FIELDSET, index);
}
export function legend(index = 0) {
    return query(TagNames.LEGEND, index);
}

export function details(index = 0) {
    return query(TagNames.DETAILS, index);
}
export function summary(index = 0) {
    return query(TagNames.SUMMARY, index);
}
export function dialog(index = 0) {
    return query(TagNames.DIALOG, index);
}
