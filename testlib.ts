import {
    TawtPanel,
    TawtList,
    TawtLabel,
    TawtFormLabel,
    TawtButton,
    TawtTextField,
    TawtForm,
    TawtImage,
    TawtImageFolder,
    TawtGrid,
    TawtCSSClass,
    TawtCSSId,
    TawtElement,
    CssColors,
    CssMeasure,
    CssDisplay,
    CssJustify,
    CssAlign,
    CssFlexDirection,
    CssBoxSizing,
    CssCursor,
    CssFontWeight,
    Mouse,
    transition,
    CssProperties,
    CssTimingFunction,
    TawtApplication,
    FontFamilies,
    CssFontLoader,
    CssFlexWrap,
} from 'tawt';

// -------------------------------------------------------------------------
// 1. Global Configurations
// -------------------------------------------------------------------------
// Load Inter font from Google Fonts to ensure it works everywhere
CssFontLoader.loadGoogleFont('Inter', [400, 700]);

// Customize the auto-ID pattern for the whole application
TawtElement.setAutoIdPattern((i) => `my-app-uid-${i}`);

const app = new TawtApplication();

// -------------------------------------------------------------------------
// 2. Shared Styles (TawtCSSClass)
// -------------------------------------------------------------------------
// A standard card style using a Class
const cardStyle = new TawtCSSClass('demo-card');
cardStyle.backgroundColor = CssColors.WHITE;
cardStyle.padding = '20px';
cardStyle.borderRadius = '12px';
cardStyle.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
cardStyle.flex = '1';
cardStyle.display = CssDisplay.FLEX;
cardStyle.flexDirection = CssFlexDirection.COLUMN;
cardStyle.gap = '15px';

// Input fields style
const inputStyle = new TawtCSSClass('demo-input');
inputStyle.padding = '10px';
inputStyle.border = '1px solid #ddd';
inputStyle.borderRadius = '6px';
inputStyle.width = '100%';
inputStyle.boxSizing = CssBoxSizing.BORDER_BOX;

// -------------------------------------------------------------------------
// 3. ID-Specific Styles (TawtCSSId)
// -------------------------------------------------------------------------
// Style specifically for a unique header element
const headerIdStyle = new TawtCSSId('unique-main-header');
headerIdStyle.backgroundColor = '#2c3e50';
headerIdStyle.color = CssColors.WHITE;
headerIdStyle.padding = '20px';
headerIdStyle.textAlign = CssAlign.CENTER;
headerIdStyle.fontSize = '24px';
headerIdStyle.fontWeight = CssFontWeight.BOLD;

// -------------------------------------------------------------------------
// 4. Components Creation
// -------------------------------------------------------------------------

// --- App Container ---
const firstPannel = new TawtPanel();
firstPannel
    .setSize(100, CssMeasure.VW, 100, CssMeasure.VH)
    .setFontFamily('Inter')
    .setBackground('#f0f2f5')
    .setDisplay(CssDisplay.FLEX)
    .setFlexDirection(CssFlexDirection.COLUMN);

// --- Header ---
const header = new TawtLabel('Tawt Library Showcase')
    .setFontFamily(FontFamilies.ComicSans.COMIC_SANS_MS)
    .applyCSSId(headerIdStyle); // Applies the ID #unique-main-header

// --- Content Grid ---

const firstPannelContent = new TawtPanel()
    .setFlex(CssFlexDirection.ROW, CssJustify.CENTER, CssAlign.START)
    .setPadding(40, CssMeasure.PX)
    .setGap(30, CssMeasure.PX)
    .setFlexWrap(CssFlexWrap.WRAP);

// =========================================================================
// Demo 1: The Form (TawtForm)
// =========================================================================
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
const passField = new TawtTextField(undefined, inputStyle, 'input-password')
    .setAttribute('type', 'password')
    .setPlaceholder('*****');

const submitBtn = new TawtButton('Login');
submitBtn
    .setPadding('10px')
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE)
    .setBorderRadius('6px')
    .setCursor(CssCursor.POINTER)
    .on(Mouse.ENTER, (e) => ((e.target as HTMLElement).style.opacity = '0.9'))
    .on(Mouse.LEAVE, (e) => ((e.target as HTMLElement).style.opacity = '1'));

const form = new TawtForm()
    .applyCSSClass(cardStyle) // Reusing the card class
    .setWidth('350px');

// Semantic structure
form.addComponent(formTitle)
    .addComponent(userLabel)
    .addField(userField)
    .addComponent(passLabel)
    .addField(passField)
    .addComponent(submitBtn);

// Logic
form.onSubmit(() => {
    const user = userField.getValue();
    alert(`Form Submitted!\nUser: ${user}\nID: ${userField.getId()}`);
});

// =========================================================================
// Demo 2: Dynamic ID Styling & Events
// =========================================================================
const dynamicCard = new TawtPanel().applyCSSClass(cardStyle).setWidth('350px');

const dynTitle = new TawtLabel('Dynamic Interactions').setFontWeight(
    CssFontWeight.BOLD
);
const infoLabel = new TawtLabel('Hover over the button to see dynamic styles.');

// Create a unique style for this button
const magicBtnId = 'magic-btn';
const magicStyle = new TawtCSSId(magicBtnId);
magicStyle.padding = '15px';
magicStyle.backgroundColor = CssColors.PURPLE;
magicStyle.color = CssColors.WHITE;
magicStyle.borderRadius = '50px';
magicStyle.textAlign = CssAlign.CENTER;
magicStyle.cursor = CssCursor.POINTER;
magicStyle.transition = transition(
    CssProperties.ALL,
    0.3,
    CssTimingFunction.EASE
);

const magicBtn = new TawtButton('Magic Button')
    .applyCSSId(magicStyle)
    .on(Mouse.CLICK, () => {
        // Direct DO manipulation allowed via generic event if needed,
        // but typically we'd change state or classes.
        alert('Magic happens!');
    });

// Assembly
dynamicCard.add(dynTitle);
dynamicCard.add(infoLabel);
dynamicCard.add(magicBtn);

// =========================================================================
// Demo 3: Auto-Generated IDs
// =========================================================================
const autoIdCard = new TawtPanel().applyCSSClass(cardStyle).setWidth('350px');

const autoTitle = new TawtLabel('Auto-ID Generation').setFontWeight(
    CssFontWeight.BOLD
);
const explainer = new TawtLabel(
    'The elements below have auto-generated IDs based on the global pattern set at the top.'
);

const listPanel = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN)
    .setGap('10px');

// Creating items in a loop
for (let i = 1; i <= 3; i++) {
    const item = new TawtLabel(`Item ${i}`);
    item.setPadding('8px').setBackground('#eee').setBorderRadius('4px');

    // We can read the ID immediately
    const idLabel = new TawtLabel(`(ID: ${item.getId()})`)
        .setFontSize('12px')
        .setColor('#666');

    const row = new TawtPanel().setFlex(
        CssFlexDirection.ROW,
        CssJustify.SPACE_BETWEEN,
        CssAlign.CENTER
    );
    row.add(item).add(idLabel);
    listPanel.add(row);
}

autoIdCard.add(autoTitle);
autoIdCard.add(explainer);
autoIdCard.add(listPanel);

// =========================================================================
// Demo 4: Custom ID via Constructor
// =========================================================================
const customIdPanel = new TawtPanel(
    cardStyle,
    'custom-id-panel-container'
).setWidth('350px');

const customIdTitle = new TawtLabel(
    'Custom ID Demo',
    undefined,
    'lbl-custom-title'
).setFontWeight(CssFontWeight.BOLD);

const customIdBtn = new TawtButton(
    'Button with Custom ID',
    () => alert('Clicked button with ID: ' + customIdBtn.getId()),
    undefined,
    'btn-custom-id-123'
);
customIdBtn
    .setPadding('10px')
    .setBackground(CssColors.GREEN)
    .setColor(CssColors.WHITE)
    .setBorderRadius('6px')
    .setCursor(CssCursor.POINTER);

const checkIdLabel = new TawtLabel('Inspect me to see ID="btn-custom-id-123"');

customIdPanel.add(customIdTitle).add(customIdBtn).add(checkIdLabel);

// =========================================================================
// Demo 5: TawtList (ul / ol)
// =========================================================================
const listPanelDemo = new TawtPanel(cardStyle, 'list-demo-panel').setWidth(
    '350px'
);

const listTitle = new TawtLabel(
    'List Demo',
    undefined,
    'lbl-list-title'
).setFontWeight(CssFontWeight.BOLD);

// Unordered List (default)
const ulLabel = new TawtLabel('Unordered List (Default):')
    .setFontSize('14px')
    .setColor('#555');
const simpleList = new TawtList(false, undefined, 'my-ul-list');
simpleList.push('First Item (String)');
simpleList.push('Second Item (String)');
simpleList.setCSS('list-style-position', 'inside'); // Fix bullet position inside padding

// Pushing a TawtElement
const richItem = new TawtLabel('I am a TawtLabel inside a LI').setColor(
    CssColors.BLUE
);
simpleList.push(richItem);

// Ordered List
const olLabel = new TawtLabel('Ordered List (Numbered):')
    .setFontSize('14px')
    .setColor('#555')
    .setMargin('10px 0 0 0');
const orderedList = new TawtList(true, undefined, 'my-ol-list');
orderedList.setCSS('list-style-position', 'inside');
orderedList.push('Step 1: Initialize');
orderedList.push('Step 2: Execute');
orderedList.push('Step 3: Verify');

listPanelDemo
    .add(listTitle)
    .add(ulLabel)
    .add(simpleList)
    .add(olLabel)
    .add(orderedList);

// =========================================================================
// Demo 6: Images & TawtImageFolder
// =========================================================================
const imgPanel = new TawtPanel(cardStyle, 'img-demo-panel').setWidth('350px');
const imgTitle = new TawtLabel(
    'Image Support',
    undefined,
    'lbl-img-title'
).setFontWeight(CssFontWeight.BOLD);

// 1. TawtImageFolder Usage
// Note: In browser we must provide the file list for index access to work
const iconsFolder = new TawtImageFolder('https://img.icons8.com/ios/50', [
    '000000/typescript.png', // index 0
    '000000/javascript--v1.png', // index 1
]);

// 2. Direct string usage via addImage()
const labelDirect = new TawtLabel('Direct URL (addImage):')
    .setFontSize('12px')
    .setColor('#666');
const directPanel = new TawtPanel()
    .setPadding('10px')
    .setBorder('1px dashed #ccc');
// Using a placeholder image service
directPanel.addImage('https://via.placeholder.com/150x50?text=Direct+Add');

// 3. Using Folder .get()
const labelFolder = new TawtLabel('From Folder .get():')
    .setFontSize('12px')
    .setColor('#666')
    .setMargin('10px 0 0 0');
const tsIcon = iconsFolder.get('000000/typescript.png');
tsIcon.setWidth('40px').setHeight('40px');

// 4. Using Folder Index Access [1] (Proxy)
const labelIndex = new TawtLabel('From Folder [1] (Index):')
    .setFontSize('12px')
    .setColor('#666')
    .setMargin('10px 0 0 0');
// @ts-ignore - access via index is proxied
const jsIcon = iconsFolder[1] as TawtImage;
if (jsIcon) {
    jsIcon.setWidth('40px').setHeight('40px');
}

const iconRow = new TawtPanel()
    .setFlex(CssFlexDirection.ROW, CssJustify.START)
    .setGap('15px');
iconRow.add(tsIcon);
if (jsIcon) iconRow.add(jsIcon);

imgPanel
    .add(imgTitle)
    .add(labelDirect)
    .add(directPanel)
    .add(labelFolder)
    .add(iconRow)
    .add(labelIndex); // Visual label only, icon is in row

// =========================================================================
// Demo 7: Grid System (TawtGrid)
// =========================================================================
// =========================================================================
// Demo 7: Full Screen Grid Layout (Complex)
// =========================================================================
const complexGridPanel = new TawtPanel(undefined, 'complex-grid-container')
    .setWidth(100, CssMeasure.PERCENT)
    .setPadding('20px')
    .setBackground('#34495e');

const complexTitle = new TawtLabel(
    'Full Layout with Grid',
    undefined,
    'lbl-complex-title'
)
    .setColor('white')
    .setFontSize('20px')
    .setFontWeight(CssFontWeight.BOLD)
    .setMargin('0 0 20px 0');

const layoutGrid = new TawtGrid();
layoutGrid.setGap('10px');

// Define a reusable style for interactive cells
const cellStyle = new TawtCSSClass('grid-cell-interactive');
cellStyle.padding = '20px';
cellStyle.borderRadius = '8px';
cellStyle.cursor = CssCursor.POINTER;
cellStyle.color = '#333';
cellStyle.fontWeight = CssFontWeight.BOLD;
cellStyle.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
cellStyle.transition = transition(
    CssProperties.TRANSFORM,
    0.2,
    CssTimingFunction.EASE_OUT
);

const addHoverEffect = (element: TawtElement) => {
    element.on(Mouse.ENTER, (e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = 'translateY(-5px)';
        el.style.boxShadow = '0 10px 15px rgba(0,0,0,0.2)';
    });
    element.on(Mouse.LEAVE, (e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    });
};

// 1. Header Row
const headerRow = layoutGrid.addRow();
const headerCol = headerRow
    .addColumn()
    .applyCSSClass(cellStyle)
    .setBackground('#e74c3c');
addHoverEffect(headerCol);
headerCol.add(
    new TawtLabel('Header (100%)').setColor('white').setFontSize('18px')
);

// 2. Main Content Row (Sidebar + Content)
const mainRow = layoutGrid.addRow();
// Sidebar (1/4)
const sidebarCol = mainRow
    .addColumn()
    .applyCSSClass(cellStyle)
    .setBackground('#f1c40f');
sidebarCol.setWeight(1);
addHoverEffect(sidebarCol);
sidebarCol.add(new TawtLabel('Sidebar (25%)').setColor('#333'));
sidebarCol.add(
    new TawtList(false).push('Menu 1').push('Menu 2').push('Menu 3')
);

// Content (3/4)
const contentCol = mainRow
    .addColumn()
    .applyCSSClass(cellStyle)
    .setBackground('#ecf0f1');
contentCol.setWeight(3);
addHoverEffect(contentCol);
contentCol.add(
    new TawtLabel('Main Content Area (75%)')
        .setColor('#2c3e50')
        .setFontSize('22px')
);
contentCol.add(
    new TawtLabel(
        'This column takes up 3x more space than the sidebar.'
    ).setMargin('10px 0')
);
const dummyImg = new TawtPanel()
    .setBackground('#bdc3c7')
    .setHeight('100px')
    .setWidth('100%')
    .setMargin('10px 0');
dummyImg.add(
    new TawtLabel('Image Placeholder')
        .setPadding('40px')
        .setTextAlign(CssAlign.CENTER)
);
contentCol.add(dummyImg);

// 3. Footer Row
const footerRow = layoutGrid.addRow();
const footerCol = footerRow
    .addColumn()
    .applyCSSClass(cellStyle)
    .setBackground('#95a5a6');
addHoverEffect(footerCol);
footerCol.add(new TawtLabel('Footer').setColor('white'));

complexGridPanel.add(complexTitle).add(layoutGrid);

// -------------------------------------------------------------------------
// 5. Mount Application
// -------------------------------------------------------------------------
firstPannelContent.add(form);
firstPannelContent.add(dynamicCard);
firstPannelContent.add(autoIdCard);
firstPannelContent.add(customIdPanel);
firstPannelContent.add(listPanelDemo);
firstPannelContent.add(imgPanel);

const wrapperPanel = new TawtPanel()
    .setFontFamily('Inter')
    .setWidth(100, CssMeasure.PERCENT)
    .setGap('50px');

wrapperPanel.add(firstPannelContent);
wrapperPanel.add(complexGridPanel);

app.add(header);
app.add(wrapperPanel);

app.mount();
