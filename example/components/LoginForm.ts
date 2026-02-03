import {
    TawtPanel,
    TawtForm,
    TawtFormLabel,
    TawtTextField,
    TawtButton,
    TawtLabel,
    CssColors,
    CssCursor,
    CssFontWeight,
    Mouse,
} from 'tawt';
import { cardStyle, inputStyle } from '../styles.ts';

// Styles imported from ../styles.ts

export class LoginForm extends TawtPanel {
    constructor() {
        super();
        this.applyCSSClass(cardStyle).setWidth('350px');

        const formTitle = new TawtLabel('Login Form Demo').setFontWeight(
            CssFontWeight.BOLD
        );

        const userLabel = new TawtFormLabel(
            'Username:',
            undefined,
            'lbl-username'
        ).setFor('input-username');
        const userField = new TawtTextField(
            undefined,
            inputStyle,
            'input-username'
        ).setPlaceholder('Type "admin"');

        const passLabel = new TawtFormLabel(
            'Password:',
            undefined,
            'lbl-password'
        ).setFor('input-password');
        const passField = new TawtTextField(
            undefined,
            inputStyle,
            'input-password'
        )
            .setAttribute('type', 'password')
            .setPlaceholder('*****');

        const submitBtn = new TawtButton('Login');
        submitBtn
            .setPadding('10px')
            .setBackground(CssColors.BLUE)
            .setColor(CssColors.WHITE)
            .setBorderRadius('6px')
            .setCursor(CssCursor.POINTER)
            .on(
                Mouse.ENTER,
                (e: Event) => ((e.target as HTMLElement).style.opacity = '0.9')
            )
            .on(
                Mouse.LEAVE,
                (e: Event) => ((e.target as HTMLElement).style.opacity = '1')
            );

        const form = new TawtForm().setWidth('100%');

        form.addComponent(formTitle)
            .addComponent(userLabel)
            .addField(userField)
            .addComponent(passLabel)
            .addField(passField)
            .addComponent(submitBtn);

        form.onSubmit(() => {
            const user = userField.getValue();
            alert(`Form Submitted!\nUser: ${user}\nID: ${userField.getId()}`);
        });

        this.add(form);
    }
}
