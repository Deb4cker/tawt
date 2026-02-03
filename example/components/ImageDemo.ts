import {
    TawtPanel,
    TawtLabel,
    TawtImageFolder,
    CssFontWeight,
    CssFlexDirection,
    CssJustify,
    TawtImage,
} from 'tawt';
import { cardStyle } from '../styles.ts';

export class ImageDemo extends TawtPanel {
    constructor() {
        super(cardStyle, 'img-demo-panel');
        this.setWidth('350px');

        const imgTitle = new TawtLabel(
            'Image Support',
            undefined,
            'lbl-img-title'
        ).setFontWeight(CssFontWeight.BOLD);

        const iconsFolder = new TawtImageFolder(
            'https://img.icons8.com/ios/50',
            ['000000/typescript.png', '000000/javascript--v1.png']
        );

        const labelDirect = new TawtLabel('Direct URL:')
            .setFontSize('12px')
            .setColor('#666');
        const directPanel = new TawtPanel()
            .setPadding('10px')
            .setBorder('1px dashed #ccc');
        directPanel.addImage(
            'https://via.placeholder.com/150x50?text=Direct+Add'
        );

        const labelFolder = new TawtLabel('From Folder:')
            .setFontSize('12px')
            .setColor('#666')
            .setMargin('10px 0 0 0');
        const tsIcon = iconsFolder.get('000000/typescript.png');
        tsIcon.setWidth('40px').setHeight('40px');

        const iconRow = new TawtPanel()
            .setFlex(CssFlexDirection.ROW, CssJustify.START)
            .setGap('15px');
        iconRow.add(tsIcon);

        this.add(imgTitle)
            .add(labelDirect)
            .add(directPanel)
            .add(labelFolder)
            .add(iconRow);
    }
}
