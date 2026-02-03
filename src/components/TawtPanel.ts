import { TawtElement } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtPanel extends TawtElement {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.DIV, cssClass, id);
    }
}
