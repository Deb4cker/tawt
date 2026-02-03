import { TawtPanel, TawtLabel, TawtList, CssFontWeight, CssColors } from 'tawt';
import { cardStyle } from '../styles.ts';

export class ListDemo extends TawtPanel {
    constructor() {
        super(cardStyle, 'list-demo-panel');
        this.setWidth('350px');

        const listTitle = new TawtLabel(
            'List Demo',
            undefined,
            'lbl-list-title'
        ).setFontWeight(CssFontWeight.BOLD);

        const ulLabel = new TawtLabel('Unordered List:')
            .setFontSize('14px')
            .setColor('#555');
        const simpleList = new TawtList(false, undefined, 'my-ul-list');
        simpleList.push('First Item');
        simpleList.push('Second Item');
        simpleList.setCSS('list-style-position', 'inside');

        const richItem = new TawtLabel('Rich Item (Label)').setColor(
            CssColors.BLUE
        );
        simpleList.push(richItem);

        const olLabel = new TawtLabel('Ordered List:')
            .setFontSize('14px')
            .setColor('#555')
            .setMargin('10px 0 0 0');
        const orderedList = new TawtList(true, undefined, 'my-ol-list');
        orderedList.setCSS('list-style-position', 'inside');
        orderedList.push('Step 1');
        orderedList.push('Step 2');
        orderedList.push('Step 3');

        this.add(listTitle)
            .add(ulLabel)
            .add(simpleList)
            .add(olLabel)
            .add(orderedList);
    }
}
