# TAWT (Typescript Abstract Window Toolkit)

> A lightweight, Swing-inspired TypeScript library for building web user interfaces with a fluent, object-oriented API.

TAWT brings the organized, object-oriented approach of Java Swing to the modern web, wrapped in the safety and developer experience of TypeScript. It provides a cleaner, component-based abstraction layer over native DOM.

> [!WARNING]
> **This project is currently under active development.**
> If you would like to know more about the project or contribute, please contact us at **tawt_development@proton.me**.

## ✨ Features

- **Object-Oriented Design**: Build your UI with classes like `TawtButton`, `TawtLabel`, and `TawtPanel`.
- **Fluent API**: Chain methods for setting properties, styles, and event listeners (e.g., `.setText("Click Me").onClick(...)`).
- **Type Safety**: Written in TypeScript with full type definitions.
- **Flexbox Made Easy**: Built-in helpers for Flexbox layouts (`.setFlex()`, `.setFlexGrow()`, etc.).
- **CSS Abstractions**: Manage styles via a structured API without juggling raw CSS strings.
- **Zero jQuery**: Now completely native and lightweight (Previous versions depended on jQuery).

## 📦 Installation

```bash
npm install tawt
```

## 🛠️ Project Setup (Vanilla JS)

To use use TAWT in a Vanilla project, you need an entry point (usually `index.html`) and a script file.

**1. Create `index.html`**

Define your entry HTML.

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My TAWT App</title>
    </head>
    <body>
        <!-- Load your script as a module -->
        <script type="module" src="/src/main.ts"></script>
    </body>
</html>
```

**2. Create your script (e.g., `src/main.ts`)**

Import TAWT and build your UI (see examples below).

---

## � Core Documentation

### 1. Basic Component Usage

All components inherit from `TawtElement`. You can chain methods to configure them.

```typescript
import { TawtButton, CssColors, CssMeasure } from 'tawt';

const btn = new TawtButton('Click Me', (e) => console.log('Clicked!'))
    .setPadding(12, CssMeasure.PX)
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE)
    .setBorderRadius(4, CssMeasure.PX);
```

### 2. Styling with `TawtCSSClass`

For reusable styles (like CSS classes), instantiate `TawtCSSClass` and apply it to multiple components.

```typescript
import { TawtCSSClass, TawtTextField, CssColors, CssBorderStyle } from 'tawt';

// Define a reusable style
const inputStyle = new TawtCSSClass();
inputStyle.padding = '12px';
inputStyle.border = '1px solid #ccc';
inputStyle.borderRadius = '6px';
inputStyle.width = '100%';

// Apply in constructor
const emailInput = new TawtTextField('email@example.com', inputStyle);

// Or apply later
const nameInput = new TawtTextField();
nameInput.applyCSSClass(inputStyle);
```

### 3. Layouts (Flexbox)

`TawtPanel` is the main container. It has built-in Flexbox helpers.

```typescript
import {
    TawtPanel,
    CssDisplay,
    CssFlexDirection,
    CssAlign,
    CssJustify,
} from 'tawt';

const container = new TawtPanel();
container
    .setDisplay(CssDisplay.FLEX)
    .setFlexDirection(CssFlexDirection.COLUMN) // Stack vertically
    .setAlignItems(CssAlign.CENTER) // Center horizontally
    .setJustifyContent(CssJustify.CENTER) // Center vertically
    .setGap(20); // 20px gap between items
```

### 4. Attributes & Events

Manipulate HTML attributes and listen for events using a fluent API.

```typescript
import { TawtTextField, CssColors } from 'tawt';

const passwordField = new TawtTextField()
    .setAttribute('type', 'password')
    .setAttribute('autocomplete', 'new-password')
    .on('focus', (e) => {
        // Change border color on focus
        (e.target as HTMLElement).style.borderColor = CssColors.BLUE;
    });
```

### 5. Mounting

Attach your application to the DOM.

```typescript
const app = new TawtApplication();
const mainPanel = new TawtPanel();
app.add(mainPanel);

// Mount to body (required to render)
app.mount();
```

---

## 🚀 Alternative: Registry Usage

For rapid prototyping, you can import everything from a single function.

```typescript
import { tawt } from 'tawt';

const {
    components: { tawtButton: TawtButton },
    css: {
        cssProperties: { CssColors },
    },
} = tawt();

new TawtButton('Test').setColor(CssColors.RED);
```

### 7. Global Configuration & Fonts

You can easily import external fonts (like Google Fonts) and set them globally.

```typescript
import { CssFontLoader, FontFamilies, TawtElement } from 'tawt';

// Load Inter font from Google Fonts (uses <link> tag for performance)
CssFontLoader.loadGoogleFont('Inter', [400, 700]);

// Or load any custom URL
// CssFontLoader.loadViaLink('https://example.com/font.css');

// Set global auto-ID pattern
TawtElement.setAutoIdPattern((i) => `app-uid-${i}`);
```

---

## 💡 Comprehensive Example: Login Form

Putting it all together: nested layouts, reusable styles, attributes, and dynamic logic.

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtTextField,
    TawtForm,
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
    TawtList,
    TawtFormLabel,
    TawtImage,
    TawtImageFolder,
    TawtGrid,
} from 'tawt';

// -------------------------------------------------------------------------
// 1. Global Configurations
// -------------------------------------------------------------------------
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
const appPannel = new TawtPanel();
appPannel
    .setSize(100, CssMeasure.VW, 100, CssMeasure.VH)
    .setFontFamily('Inter')
    .setBackground('#f0f2f5')
    .setBackground('#f0f2f5')
    .setDisplay(CssDisplay.FLEX)
    .setFlexDirection(CssFlexDirection.COLUMN); // Default is `COLUMN`.
// --- Header ---
const header = new TawtLabel('Tawt Library Showcase')
    .setFontFamily(FontFamilies.ComicSans.COMIC_SANS_MS)
    .applyCSSId(headerIdStyle); // Applies the ID #unique-main-header

// --- Content Grid ---
const contentGrid = new TawtPanel()
    .setFlex(CssFlexDirection.ROW, CssJustify.CENTER, CssAlign.START)
    .setPadding('40px')
    .setGap('30px')
    .setFlexWrap('wrap');

// =========================================================================
// Demo 1: The Form (TawtForm)
// =========================================================================
const formTitle = new TawtLabel('Login Form Demo').setFontWeight(
    CssFontWeight.BOLD
);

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

// -------------------------------------------------------------------------
// 5. Mount Application
// -------------------------------------------------------------------------
contentGrid.add(form);
contentGrid.add(dynamicCard);
contentGrid.add(autoIdCard);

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
    .add(labelIndex);

// =========================================================================
// Demo 7: Grid System
// =========================================================================
const grid = new TawtGrid();
grid.setGap('10px');

// Add a row
const row = grid.addRow();

// Add columns (they auto-balance by default)
row.addColumn()
    .setBackground('#FF6B6B')
    .setPadding('20px')
    .add(new TawtLabel('Column 1'));

row.addColumn()
    .setBackground('#4ECDC4')
    .setPadding('20px')
    .add(new TawtLabel('Column 2'));

// Uneven columns
const row2 = grid.addRow();
row2.addColumn().setWeight(2).setBackground('#FFE66D'); // Takes 2/3
row2.addColumn().setWeight(1).setBackground('#1A535C'); // Takes 1/3

contentGrid.add(customIdPanel);
contentGrid.add(listPanelDemo);
contentGrid.add(imgPanel);

// === Wrapper for Demos ===
const wrapper = new TawtPanel().setGap('50px');
wrapper.add(contentGrid);
wrapper.add(grid); // Add the full-screen grid demo

app.add(header);
app.add(wrapper);
app.mount();
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT
