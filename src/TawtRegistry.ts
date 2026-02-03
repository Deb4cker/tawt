import * as TagNames from './dom/TagNames';
import * as Tags from './dom/Tags';
import * as QueryElements from './dom/QueryElements';

import {
    CssProperties,
    CssDisplay,
    CssPosition,
    CssOverflow,
    CssBoxSizing,
    CssFlexDirection,
    CssFlexWrap,
    CssJustify,
    CssAlign,
    CssTextAlign,
    CssFontWeight,
    CssFontStyle,
    CssTextDecoration,
    CssTextTransform,
    CssWhiteSpace,
    CssBorderStyle,
    CssCursor,
    CssColors,
    CssMeasure,
    FontFamilies,
    TawtCSSClass,
} from './css';

import { Events, TawtElement, TawtBase, TawtApplication } from './core';

import {
    TawtButton,
    TawtLabel,
    TawtTextField,
    TawtPanel,
    TawtMainPanel,
    TextualElement,
} from './components';

export function tawt() {
    return {
        dom: {
            tagNames: TagNames,
            tags: Tags,
            queryElements: QueryElements,
        },
        css: {
            cssProperties: {
                CssProperties,
                CssDisplay,
                CssPosition,
                CssOverflow,
                CssBoxSizing,
                CssFlexDirection,
                CssFlexWrap,
                CssJustify,
                CssAlign,
                CssTextAlign,
                CssFontWeight,
                CssFontStyle,
                CssTextDecoration,
                CssTextTransform,
                CssWhiteSpace,
                CssBorderStyle,
                CssCursor,
                CssColors,
            },
            cssMeasures: { CssMeasure },
            cssFontFamilies: { FontFamilies },
            tawtCSSClass: TawtCSSClass,
        },
        core: {
            events: Events,
            tawtElement: { TawtElement, TawtBase },
            tawtApplication: TawtApplication,
        },
        components: {
            tawtButton: TawtButton,
            tawtLabel: TawtLabel,
            tawtTextField: TawtTextField,
            tawtPanel: TawtPanel,
            tawtMainPanel: TawtMainPanel,
            textualElement: TextualElement,
        },
    };
}
