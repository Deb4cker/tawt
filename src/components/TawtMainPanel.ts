import { TawtBase } from '../core';
import { TawtCSSClass } from '../css';
import { TagNames } from '../dom';

export class TawtMainPanel extends TawtBase {
    constructor(cssClass?: TawtCSSClass) {
        super(TagNames.MAIN, cssClass);
    }
}
