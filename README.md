# TAWT (TypeScript Abstract Window Toolkit)

> A modern, lightweight, Swing-inspired library for building web UIs with a **fluent, object-oriented API**.

TAWT brings the structure and elegance of component-based development to the DOM, wrapped in TypeScript's type safety. Build interfaces with **classes instead of templates** and **methods instead of CSS files**.

> [!WARNING]
> **This project is currently under active development.**  
> If you'd like to contribute or learn more, contact us at **tawt_development@proton.me**.

---

## ✨ Features

- **Object-Oriented**: Build UIs with classes (`TawtButton`, `TawtPanel`, `TawtLabel`)
- **Fluent API**: Chain methods continuously (`.width(100).height(50).onClick(...)`)
- **Type-Safe CSS**: Fully typed properties with enums (no string typos!)
- **Reusable Styles**: Define `TawtCSSClass` once, apply everywhere
- **Compile-Time CSS**: Styles are injected into the DOM automatically when classes are instantiated
- **Zero Dependencies**: Lightweight and native (jQuery removed)

---

## 📦 Installation

```bash
npm install tawt
```

---

## � Running the Example

This repository includes a complete example application in the `example/` folder demonstrating all TAWT features.

**To run it:**

1. Clone this repository
2. Open `index.html` in your browser, or
3. Run the dev server:
    ```bash
    npm run dev
    ```

The example showcases:

- Login forms with validation
- Dynamic tables and grids
- Image galleries
- Reusable CSS classes
- Flexbox layouts

---

## �🏗️ Core Concepts

### TawtApplication

The entry point for your application. Manages the root container and mounts to the DOM.

```typescript
import { TawtApplication, TawtPanel } from 'tawt';

const app = new TawtApplication();
const mainPanel = new TawtPanel();

app.add(mainPanel);
app.mount(); // Attaches to document.body
```

### TawtElement

Base class for all components. Provides fluent methods for styling, events, and DOM manipulation.

```typescript
import { TawtLabel, CssColors } from 'tawt';

const label = new TawtLabel('Hello World')
    .setColor(CssColors.BLUE)
    .setFontSize(24)
    .setFontWeight('bold')
    .setPadding(10);
```

---

## 🧩 Components

### TawtPanel

A container `<div>` with built-in flexbox helpers.

```typescript
import { TawtPanel, CssFlexDirection, CssJustify, CssAlign } from 'tawt';

const card = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN, CssJustify.CENTER, CssAlign.CENTER)
    .setGap(20)
    .setPadding(30)
    .setBackground('#f5f5f5')
    .setBorderRadius(8);
```

### TawtButton

An interactive button with click handlers.

```typescript
import { TawtButton, CssColors, CssCursor } from 'tawt';

const btn = new TawtButton('Click Me', () => alert('Clicked!'))
    .setPadding(12)
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE)
    .setBorderRadius(4)
    .setCursor(CssCursor.POINTER);
```

### TawtLabel

A text label (`<span>` by default).

```typescript
import { TawtLabel, CssFontWeight } from 'tawt';

const title = new TawtLabel('Welcome')
    .setFontSize(32)
    .setFontWeight(CssFontWeight.BOLD)
    .setColor('#333');
```

### TawtTextField

An input field (`<input type="text">`).

```typescript
import { TawtTextField } from 'tawt';

const emailInput = new TawtTextField()
    .setPlaceholder('Enter your email')
    .setAttribute('type', 'email')
    .setPadding(10)
    .setBorder('1px solid #ccc')
    .setBorderRadius(4);

// Get value
const email = emailInput.getValue();
```

### TawtForm

A semantic `<form>` with submit handling.

```typescript
import { TawtForm, TawtFormLabel, TawtTextField, TawtButton } from 'tawt';

const form = new TawtForm();

const usernameLabel = new TawtFormLabel('Username:').setFor('username-input');
const usernameField = new TawtTextField(undefined, undefined, 'username-input');

const submitBtn = new TawtButton('Submit');

form.addComponent(usernameLabel)
    .addField(usernameField)
    .addComponent(submitBtn)
    .onSubmit(() => {
        console.log('Username:', usernameField.getValue());
    });
```

### TawtList

Ordered (`<ol>`) or unordered (`<ul>`) lists.

```typescript
import { TawtList, TawtLabel } from 'tawt';

// Unordered list
const ul = new TawtList(false); // false = <ul>
ul.push('Item 1');
ul.push('Item 2');
ul.push(new TawtLabel('Rich Item').setColor('blue'));

// Ordered list
const ol = new TawtList(true); // true = <ol>
ol.push('Step 1');
ol.push('Step 2');
```

### TawtImage

An `<img>` element with fluent sizing.

```typescript
import { TawtImage } from 'tawt';

const logo = new TawtImage('https://example.com/logo.png')
    .setWidth(200)
    .setHeight(100)
    .setBorderRadius(8);
```

### TawtImageFolder

Manage multiple images from a base URL.

```typescript
import { TawtImageFolder } from 'tawt';

const icons = new TawtImageFolder('https://img.icons8.com/ios/50', [
    '000000/typescript.png',
    '000000/javascript.png',
]);

const tsIcon = icons.get('000000/typescript.png');
tsIcon.setWidth(40).setHeight(40);

// Or use index access (Proxy-based)
// @ts-ignore
const jsIcon = icons[1];
```

### TawtGrid & TawtTable

Grid and table layouts (see `src/components/grid` and `src/components/table` for details).

```typescript
import { TawtGrid } from 'tawt';

const grid = new TawtGrid();
const row = grid.addRow();

row.addColumn().setWeight(2).setBackground('#FF6B6B'); // 2/3 width
row.addColumn().setWeight(1).setBackground('#4ECDC4'); // 1/3 width
```

---

## 🎨 CSS Styling

### Compile-Time CSS Loading

**TAWT automatically injects CSS into the DOM when you instantiate `TawtCSSClass` or `TawtCSSId`.** You don't need to manually manage stylesheets.

```typescript
import { TawtCSSClass, CssColors } from 'tawt';

// This creates a .card class and injects it into <style> tag
const cardStyle = new TawtCSSClass('card');
cardStyle
    .backgroundColor(CssColors.WHITE)
    .padding(20)
    .borderRadius(12)
    .boxShadow('0 2px 10px rgba(0,0,0,0.1)');

// Apply to components
const panel = new TawtPanel();
panel.applyCSSClass(cardStyle);
```

### Fluent CSS API

All CSS properties are available as fluent methods on `TawtCSSClass`, `TawtCSSId`, and `TawtElement`.

#### Single Property

```typescript
import { TawtCSSClass, CssMeasure } from 'tawt';

const style = new TawtCSSClass('example');
style.width(100, CssMeasure.PERCENT);
style.height(50, CssMeasure.VH);
style.margin(10, 20, 10, 20); // top, right, bottom, left (defaults to px)
```

#### Method Chaining

```typescript
const btnStyle = new TawtCSSClass('primary-btn')
    .backgroundColor('#007bff')
    .color('white')
    .padding(12, 24, 12, 24)
    .borderRadius(6)
    .cursor('pointer')
    .fontWeight('bold')
    .fontSize(16);
```

#### Flexbox Shorthand

```typescript
import { TawtCSSClass, CssFlexDirection, CssJustify, CssAlign } from 'tawt';

const containerStyle = new TawtCSSClass('flex-container');
containerStyle.flex(
    CssFlexDirection.ROW,
    CssJustify.SPACE_BETWEEN,
    CssAlign.CENTER
);
```

### TawtCSSClass vs TawtCSSId

- **`TawtCSSClass`**: Reusable style (compiles to `.classname`)
- **`TawtCSSId`**: Unique style (compiles to `#idname`)

```typescript
import { TawtCSSClass, TawtCSSId } from 'tawt';

// Reusable class
const buttonClass = new TawtCSSClass('btn');
buttonClass.padding(10).borderRadius(4);

// Unique ID
const headerId = new TawtCSSId('main-header');
headerId.fontSize(32).fontWeight('bold');

// Apply
const btn1 = new TawtButton('Button 1');
btn1.applyCSSClass(buttonClass);

const header = new TawtLabel('Header');
header.applyCSSId(headerId);
```

### Inline Styles vs Classes

You can mix inline styles (via `TawtElement` methods) with classes:

```typescript
const panel = new TawtPanel();
panel.applyCSSClass(cardStyle); // Apply class
panel.setBackground('red'); // Override with inline style
```

**Note**: Inline styles have higher specificity than classes.

---

## 🚀 Complete Example

```typescript
import {
    TawtApplication,
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtTextField,
    TawtForm,
    TawtFormLabel,
    TawtCSSClass,
    CssColors,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssCursor,
    CssFontWeight,
    CssMeasure,
} from 'tawt';

// 1. Create Application
const app = new TawtApplication();

// 2. Define Reusable Styles
const cardStyle = new TawtCSSClass('card')
    .backgroundColor(CssColors.WHITE)
    .padding(20)
    .borderRadius(12)
    .boxShadow('0 2px 10px rgba(0,0,0,0.05)');

const inputStyle = new TawtCSSClass('input')
    .padding(10)
    .border('1px solid #ddd')
    .borderRadius(6)
    .width(100, CssMeasure.PERCENT);

// 3. Build UI
const container = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN, CssJustify.CENTER, CssAlign.CENTER)
    .setGap(30)
    .setPadding(40)
    .setBackground('#f0f2f5')
    .setWidth(100, CssMeasure.VW)
    .setMinHeight(100, CssMeasure.VH);

const title = new TawtLabel('Login Form')
    .setFontSize(24)
    .setFontWeight(CssFontWeight.BOLD)
    .setColor('#333');

const form = new TawtForm().applyCSSClass(cardStyle).setWidth('350px');

const emailLabel = new TawtFormLabel('Email:').setFor('email-input');
const emailField = new TawtTextField(
    undefined,
    inputStyle,
    'email-input'
).setPlaceholder('you@example.com');

const passwordLabel = new TawtFormLabel('Password:').setFor('password-input');
const passwordField = new TawtTextField(undefined, inputStyle, 'password-input')
    .setAttribute('type', 'password')
    .setPlaceholder('••••••••');

const submitBtn = new TawtButton('Login')
    .setPadding(12)
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE)
    .setBorderRadius(6)
    .setCursor(CssCursor.POINTER);

form.addComponent(emailLabel)
    .addField(emailField)
    .addComponent(passwordLabel)
    .addField(passwordField)
    .addComponent(submitBtn)
    .onSubmit(() => {
        alert(`Email: ${emailField.getValue()}`);
    });

container.add(title).add(form);
app.add(container);

// 4. Mount
app.mount();
```

---

## 📚 API Reference

### Core

- `TawtApplication` - Application entry point
- `TawtElement` - Base class for all components

### Components

- `TawtPanel` - Container with flexbox
- `TawtButton` - Interactive button
- `TawtLabel` - Text label
- `TawtTextField` - Input field
- `TawtForm` - Form with submit handling
- `TawtFormLabel` - Label for form fields
- `TawtList` - Ordered/unordered lists
- `TawtImage` - Image element
- `TawtImageFolder` - Image collection manager
- `TawtGrid` - Grid layout system
- `TawtTable` - Table layout

### CSS

- `TawtCSSClass` - Reusable CSS class
- `TawtCSSId` - Unique CSS ID
- `CssProperties` - CSS property constants
- `CssColors` - Color constants
- `CssMeasure` - Unit constants (PX, EM, REM, PERCENT, VW, VH, etc.)
- Enums: `CssDisplay`, `CssPosition`, `CssFlexDirection`, `CssJustify`, `CssAlign`, `CssCursor`, etc.

---

## 🤝 Contributing

Contributions are welcome! Please submit a Pull Request.

## 📄 License

MIT
