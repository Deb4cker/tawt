import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    CssFontWeight,
    Mouse,
} from 'tawt';
import { cardStyle, magicBtnStyle } from '../styles.ts';

export class DynamicDemo extends TawtPanel {
    constructor() {
        super(cardStyle); // No ID
        this.setWidth('350px');

        const dynTitle = new TawtLabel('Dynamic Interactions').setFontWeight(
            CssFontWeight.BOLD
        );
        const infoLabel = new TawtLabel(
            'Hover over the button to see dynamic styles.'
        );

        const magicStyle = magicBtnStyle;
        const magicBtn = new TawtButton('Magic Button')
            .applyCSSId(magicStyle)
            .on(Mouse.CLICK, () => alert('Magic happens!'));

        this.add(dynTitle).add(infoLabel).add(magicBtn);
    }
}
