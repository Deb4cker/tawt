import { TawtElement } from '../../core/TawtElement';
import { TagNames } from '../../dom';
import { TawtCSSClass } from '../../css';

export class TawtTableCell extends TawtElement {
    constructor(cssClass?: TawtCSSClass, id?: string) {
        super(TagNames.TD, cssClass, id);
    }
}
