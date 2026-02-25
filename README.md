# tawt

<<<<<<< HEAD
> **A lightweight, fluent, object-oriented UI library for the browser.**  
> Build web interfaces with TypeScript the way you'd build a Java Swing application — no templates, no JSX, just pure code.
=======
> A modern and lightweight library for building web UIs with a **fluent, object-oriented API**.
>>>>>>> 01e7126ca5b0b6113ebdd1e95a697645a71572ca

[![npm version](https://img.shields.io/npm/v/tawt.svg)](https://www.npmjs.com/package/tawt)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)

---

## Table of Contents

- [Overview](#overview)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Core Concepts](#core-concepts)
    - [TawtElement & TawtBase](#tawtelement--tawtbase)
    - [TawtApplication](#tawtapplication)
    - [Fluent API & Method Chaining](#fluent-api--method-chaining)
- [Components](#components)
    - [TawtPanel](#tawtpanel)
    - [TawtLabel](#tawtlabel)
    - [TawtButton](#tawtbutton)
    - [TawtImage & TawtImageFolder](#tawtimage--tawtimagefolder)
    - [TawtList](#tawtlist)
    - [TawtForm, TawtFormLabel & TawtTextField](#tawtform-tawtformlabel--tawttextfield)
    - [TawtGrid, TawtGridRow & TawtGridColumn](#tawtgrid-tawtgridrow--tawtgridcolumn)
    - [TawtTable, TawtTableRow & TawtTableCell](#tawttable-tawttablerow--tawttablecell)
- [Styling System](#styling-system)
    - [Inline Styles via TawtElement Methods](#inline-styles-via-tawtelement-methods)
    - [TawtCSSClass — Reusable Classes](#tawtcssclass--reusable-classes)
    - [TawtCSSId — ID-Based Styles](#tawtcssid--id-based-styles)
    - [CSS Enums & Constants](#css-enums--constants)
    - [CssMeasure Units](#cssmeasure-units)
    - [transition() Helper](#transition-helper)
    - [CssFontLoader — Loading Fonts](#cssfontloader--loading-fonts)
- [Events](#events)
- [HTTP Client — TawtHttp](#http-client--tawthttp)
    - [Static Quick Methods](#static-quick-methods)
    - [Instance with Configuration](#instance-with-configuration)
    - [Authentication](#authentication)
    - [Error Handling — TawtHttpError](#error-handling--tawthttperror)
- [DOM Utilities](#dom-utilities)
- [Custom ID Generation](#custom-id-generation)
- [Extending Tawt — Creating Custom Components](#extending-tawt--creating-custom-components)
- [API Reference](#api-reference)
    - [Layout & Display](#layout--display)
    - [Dimensions & Sizing](#dimensions--sizing)
    - [Spacing](#spacing)
    - [Positioning](#positioning)
    - [Typography](#typography)
    - [Borders](#borders)
    - [Attributes & State](#attributes--state)
    - [Content](#content)
    - [Hierarchy](#hierarchy)
    - [Mounting](#mounting)
- [Complete Example](#complete-example)
- [License](#license)

---

## Overview

**tawt** provides a fully programmatic, code-first way to build browser UIs. Instead of writing HTML templates or JSX, you create and compose components directly in TypeScript:

```typescript
import { TawtApplication, TawtLabel, TawtButton } from 'tawt';

const app = new TawtApplication();

app.add(
    new TawtLabel('Hello, tawt!')
        .setFontSize(32)
        .setColor('#333')
        .setMargin('20px')
);

app.mount();
```

**What is tawt for?**

tawt is designed for **small-to-medium web applications** — the kind where pulling in React, Vue, or Angular would be serious overkill, but writing everything with raw `document.createElement` calls would quickly become painful and hard to maintain.

Think: internal tools, admin dashboards, quick prototypes, lightweight widgets, browser extensions, or any self-contained interactive page that needs structure without a full framework.

> **tawt sits exactly in the gap between vanilla DOM and a full SPA framework.**  
> You get classes, composition, reusable styles, and an HTTP client — without a build-time compiler, a virtual DOM, or a 40 kB runtime.

**Why tawt?**

- ✅ **Zero dependencies** — no framework, no runtime overhead
- ✅ **Fluent API** — every method returns `this`, enabling elegant chaining
- ✅ **Fully typed** — first-class TypeScript with enums for all CSS values
- ✅ **Composable** — extend any component with a simple class
- ✅ **CSS-in-JS** — define reusable classes and ID styles programmatically
- ✅ **Built-in HTTP client** — `TawtHttp` for API requests
- ✅ **ESM + CJS** — works with Vite, Webpack, Node, or a plain `<script>` tag

---

## Installation

```bash
npm install tawt
```

```bash
yarn add tawt
```

```bash
pnpm add tawt
```

---

## Quick Start

### With a bundler (Vite / Webpack / etc.)

```typescript
import {
    TawtApplication,
    TawtPanel,
    TawtLabel,
    TawtButton,
    CssFlexDirection,
    CssJustify,
    CssAlign,
} from 'tawt';

const app = new TawtApplication();

const panel = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN, CssJustify.CENTER, CssAlign.CENTER)
    .setSize('100%', '100vh')
    .setBackground('#f0f0f0');

panel.add(new TawtLabel('Welcome to tawt').setFontSize(32).setColor('#222'));

panel.add(
    new TawtButton('Click Me', () => alert('Hello!')).setPadding('10px 20px')
);

app.add(panel);
app.mount();
```

### With a plain HTML `<script>` tag (UMD)

```html
<script src="https://unpkg.com/tawt/dist/tawt.umd.cjs"></script>
<script>
    const { TawtApplication, TawtLabel } = tawt;
    const app = new TawtApplication();
    app.add(new TawtLabel('Hello from CDN!'));
    app.mount();
</script>
```

---

## Step-by-Step Guide

This guide walks you through building a real feature with tawt from scratch.

### Step 1 — Install and bootstrap your project

```bash
npm create vite@latest my-app -- --template vanilla-ts
cd my-app
npm install tawt
```

Open `src/main.ts` and replace its contents:

```typescript
import { TawtApplication } from 'tawt';

const app = new TawtApplication();
app.mount();
```

Run the dev server:

```bash
npm run dev
```

You now have a blank tawt app running in the browser.

---

### Step 2 — Add your first component

Create `src/components/WelcomeBanner.ts`:

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssCursor,
} from 'tawt';

export class WelcomeBanner extends TawtPanel {
    protected init(): void {
        this.setFlex(
            CssFlexDirection.COLUMN,
            CssJustify.CENTER,
            CssAlign.CENTER
        )
            .setSize('100%', '100vh')
            .setBackground('#f0f4ff');

        const title = new TawtLabel('Hello, tawt!')
            .setFontSize(40)
            .setFontWeight('700')
            .setColor('#1e1b4b');

        const subtitle = new TawtLabel('Small apps, a lot less pain.')
            .setFontSize(18)
            .setColor('#6b7280')
            .setMargin('8px 0 32px');

        const btn = new TawtButton('Get started', () => alert('🎉 It works!'))
            .setPadding('12px 28px')
            .setBackground('#4f46e5')
            .setColor('#fff')
            .setBorderRadius('8px')
            .setCursor(CssCursor.POINTER);

        this.add(title).add(subtitle).add(btn);
    }
}
```

Mount it in `src/main.ts`:

```typescript
import { TawtApplication } from 'tawt';
import { WelcomeBanner } from './components/WelcomeBanner';

const app = new TawtApplication();
app.add(new WelcomeBanner());
app.mount();
```

---

### Step 3 — Define reusable styles

Create `src/styles.ts` to centralise your design tokens:

```typescript
import { TawtCSSClass, CssFontLoader, CssFlexDirection } from 'tawt';

// Load a Google Font once at startup
CssFontLoader.loadGoogleFont('Inter', [400, 600, 700]);

export const cardStyle = new TawtCSSClass()
    .background('#fff')
    .borderRadius(12)
    .padding(24)
    .boxShadow('0 4px 12px rgba(0,0,0,0.08)')
    .flex(CssFlexDirection.COLUMN)
    .gap(16);

export const inputStyle = new TawtCSSClass()
    .padding(10)
    .borderRadius(6)
    .border('1px solid #d1d5db')
    .fontSize(14)
    .width('100%');
```

Now apply them in components:

```typescript
import { cardStyle } from '../styles';

const card = new TawtPanel().applyCSSClass(cardStyle);
```

---

### Step 4 — Build a form

```typescript
import {
    TawtPanel,
    TawtForm,
    TawtFormLabel,
    TawtTextField,
    TawtButton,
    CssCursor,
} from 'tawt';
import { cardStyle, inputStyle } from '../styles';

export class ContactForm extends TawtPanel {
    protected init(): void {
        this.applyCSSClass(cardStyle).setWidth('380px');

        const nameLabel = new TawtFormLabel('Your name').setFor('input-name');
        const nameField = new TawtTextField(
            undefined,
            inputStyle,
            'input-name'
        ).setPlaceholder('Alice');

        const submitBtn = new TawtButton('Submit')
            .setBackground('#4f46e5')
            .setColor('#fff')
            .setPadding('10px 20px')
            .setBorderRadius('6px')
            .setCursor(CssCursor.POINTER);

        const form = new TawtForm()
            .addComponent(nameLabel)
            .addField(nameField)
            .addComponent(submitBtn);

        form.onSubmit(() => {
            console.log('Name:', nameField.getValue());
        });

        this.add(form);
    }
}
```

---

### Step 5 — Fetch data from an API

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtHttp,
    TawtHttpError,
    CssFlexDirection,
} from 'tawt';

interface Post {
    id: number;
    title: string;
    body: string;
}

export class PostList extends TawtPanel {
    protected init(): void {
        this.setFlex(CssFlexDirection.COLUMN).setGap(12).setPadding(24);

        const status = new TawtLabel('Loading posts...')
            .setColor('#6b7280')
            .setFontSize(14);

        this.add(status);
        this.loadPosts(status);
    }

    private async loadPosts(status: TawtLabel): Promise<void> {
        try {
            const res = await TawtHttp.get<Post[]>(
                'https://jsonplaceholder.typicode.com/posts?_limit=5'
            );
            status.setVisible(false);
            res.data.forEach((post) => {
                const card = new TawtPanel()
                    .setBackground('#fff')
                    .setPadding(16)
                    .setBorderRadius(8)
                    .setFlex(CssFlexDirection.COLUMN)
                    .setGap(4);
                card.add(new TawtLabel(post.title).setFontWeight('600'));
                card.add(
                    new TawtLabel(post.body).setColor('#555').setFontSize(13)
                );
                this.add(card);
            });
        } catch (e) {
            if (e instanceof TawtHttpError) {
                status
                    .setText(`Error ${e.status}: ${e.message}`)
                    .setColor('red');
            }
        }
    }
}
```

---

### Step 6 — Put it all together

```typescript
import {
    TawtApplication,
    TawtPanel,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssMeasure,
} from 'tawt';
import { WelcomeBanner } from './components/WelcomeBanner';
import { ContactForm } from './components/ContactForm';
import { PostList } from './components/PostList';

const app = new TawtApplication();

const layout = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN, CssJustify.START, CssAlign.CENTER)
    .setWidth(100, CssMeasure.PERCENT)
    .setGap(40)
    .setPadding(40);

layout.add(new WelcomeBanner());
layout.add(new ContactForm());
layout.add(new PostList());

app.add(layout);
app.mount();
```

You now have a complete small app with layout, forms, styling, and API calls — all in TypeScript, no framework required.

---

## Core Concepts

### TawtElement & TawtBase

All tawt components inherit from `TawtBase`, which wraps a native `HTMLElement` and exposes the full fluent API. `TawtElement` extends `TawtBase` with class and ID management helpers.

```typescript
import { TawtElement } from 'tawt';

// Create any HTML element by tag name
const div = new TawtElement('div');
div.setText('Hello').setColor('red').setFontSize(18).mount('#app');

// Access the raw DOM element when needed
const rawEl: HTMLElement = div.htmlElement;
```

**Auto-generated IDs**: Every element automatically receives a unique ID (`tawt-uid-0`, `tawt-uid-1`, etc.) unless you provide one explicitly.

```typescript
const el = new TawtElement('div', undefined, 'my-custom-id');
console.log(el.getId()); // 'my-custom-id'
```

---

### TawtApplication

`TawtApplication` is the root entry point for your app. It creates a full-page container (`#app`) and mounts it to the document body.

```typescript
import { TawtApplication } from 'tawt';

const app = new TawtApplication();

// Add top-level components
app.add(myHeaderPanel);
app.add(myContentPanel);

// Mount the whole application to the DOM
app.mount();

// Access the root panel
const root = app.getMainPanel();

// Debug: get the full formatted HTML structure
console.log(app.getFormattedHTML());
```

---

### Fluent API & Method Chaining

Every setter on `TawtBase` and `TawtBaseCSS` returns `this`, so you can chain freely:

```typescript
new TawtPanel()
    .setWidth('400px')
    .setBackground('#fff')
    .setPadding('24px')
    .setBorderRadius('12px')
    .setBorder('1px solid #e0e0e0')
    .setFlex(CssFlexDirection.COLUMN, CssJustify.START, CssAlign.STRETCH)
    .setGap(16);
```

---

## Components

### TawtPanel

`TawtPanel` is the primary layout container. It wraps a `<div>` and applies flexbox by default (row direction).

```typescript
import { TawtPanel, CssFlexDirection } from 'tawt';

// Row layout (default)
const row = new TawtPanel();

// Column layout
const col = new TawtPanel(undefined, undefined, CssFlexDirection.COLUMN);

// Apply a CSS class
const styled = new TawtPanel(myClass);

// Quickly add an image
const banner = new TawtPanel();
banner.addImage('https://example.com/photo.jpg');
//  or with a TawtImage instance:
banner.addImage(new TawtImage('logo.png', 'Logo'));

// Nest panels
row.add(col);
```

---

### TawtLabel

A lightweight `<span>` for text content.

```typescript
import { TawtLabel } from 'tawt';

const title = new TawtLabel('Hello, World!')
    .setFontSize(24)
    .setFontWeight('bold')
    .setColor('#222');

// Associate with a form control
const label = new TawtLabel('Email:').setFor('email-field');
```

---

### TawtButton

A `<button>` element with an optional click handler.

```typescript
import { TawtButton, CssCursor } from 'tawt';

const btn = new TawtButton('Submit', (e) => {
    console.log('Clicked!', e);
});

btn.setPadding('10px 24px')
    .setBackground('#007bff')
    .setColor('#fff')
    .setBorderRadius('6px')
    .setCursor(CssCursor.POINTER);

// Attach additional listeners at any time
btn.onClick((e) => console.log('Also clicked'));

// Disable / re-enable
btn.setEnabled(false);
btn.setEnabled(true);
```

---

### TawtImage & TawtImageFolder

`TawtImage` renders an `<img>` tag. `TawtImageFolder` manages a directory of images.

```typescript
import { TawtImage, TawtImageFolder } from 'tawt';

// Single image
const img = new TawtImage('https://example.com/hero.jpg', 'Hero Image')
    .setWidth('100%')
    .setAttribute('loading', 'lazy');

// Image from a folder + filename
const folder = new TawtImageFolder('public/images', [
    'photo1.jpg',
    'photo2.jpg',
    'photo3.jpg',
]);

// Access by filename
const photo = folder.get('photo1.jpg');

// Access by index (alphabetical order)
const first = folder[0]; // TawtImage for 'photo1.jpg'
const second = folder[1]; // TawtImage for 'photo2.jpg'

panel.addImage(folder[0]);
```

---

### TawtList

A `<ul>` or `<ol>` list that auto-wraps content in `<li>` tags.

```typescript
import { TawtList, TawtLabel } from 'tawt';

// Unordered list (default)
const ul = new TawtList();
ul.push('Item One').push('Item Two').push('Item Three');

// Ordered list
const ol = new TawtList(true);
ol.addItem('First').addItem('Second');

// Rich items (any TawtElement)
const richItem = new TawtLabel('Bold item').setFontWeight('bold');
ul.push(richItem);
```

---

### TawtForm, TawtFormLabel & TawtTextField

Build semantic HTML forms with automatic submit-prevention.

```typescript
import { TawtForm, TawtFormLabel, TawtTextField, TawtButton } from 'tawt';

const emailLabel = new TawtFormLabel('Email:', undefined, 'lbl-email').setFor(
    'input-email'
);

const emailField = new TawtTextField(
    undefined,
    undefined,
    'input-email'
).setPlaceholder('you@example.com');

const passwordField = new TawtTextField()
    .setAttribute('type', 'password')
    .setPlaceholder('••••••••');

const submitBtn = new TawtButton('Login');

const form = new TawtForm();

form.addComponent(emailLabel)
    .addField(emailField)
    .addField(passwordField)
    .addComponent(submitBtn);

// Automatically prevents page reload on submit
form.onSubmit(() => {
    const email = emailField.getValue();
    const pass = passwordField.getValue();
    console.log({ email, pass });
});
```

**TawtTextField API:**

| Method                             | Description                           |
| ---------------------------------- | ------------------------------------- |
| `getValue()`                       | Returns the current input value       |
| `setValue(v)`                      | Programmatically sets the input value |
| `setPlaceholder(t)`                | Sets the placeholder text             |
| `setAttribute('type', 'password')` | Changes the input type                |

---

### TawtGrid, TawtGridRow & TawtGridColumn

A flex-based grid system built with nested panels (row → column).

```typescript
import { TawtGrid, CssMeasure } from 'tawt';

const grid = new TawtGrid();
grid.setGap(16);

// --- Row 1: Full-width header ---
const headerRow = grid.addRow();
const header = headerRow.addColumn();
header
    .add(new TawtLabel('Header').setFontSize(24).setColor('white'))
    .setBackground('#e74c3c')
    .setPadding('20px');

// --- Row 2: Sidebar + Content ---
const mainRow = grid.addRow();

const sidebar = mainRow.addColumn();
sidebar.setWeight(1); // Takes 1 part (25%)
sidebar.add(new TawtLabel('Sidebar'));

const content = mainRow.addColumn();
content.setWeight(3); // Takes 3 parts (75%)
content.add(new TawtLabel('Main Content'));

// --- Row 3: Footer ---
const footerRow = grid.addRow();
const footer = footerRow.addColumn();
footer.add(new TawtLabel('Footer'));

panel.add(grid);
```

`setWeight(n)` sets `flex-grow: n` on a column, giving you proportional sizing.

---

### TawtTable, TawtTableRow & TawtTableCell

Native `<table>` element builder.

```typescript
import { TawtTable } from 'tawt';

const table = new TawtTable();
table.setBorder('1px solid #ccc').setWidth('100%');

// Add a header row
const headerRow = table.addRow();
headerRow.addCell('Name').setFontWeight('bold').setBackground('#f5f5f5');
headerRow.addCell('Email').setFontWeight('bold').setBackground('#f5f5f5');
headerRow.addCell('Role').setFontWeight('bold').setBackground('#f5f5f5');

// Add data rows
const row1 = table.addRow();
row1.addCell('Alice');
row1.addCell('alice@example.com');
row1.addCell('Admin');

const row2 = table.addRow();
row2.addCell('Bob');
row2.addCell('bob@example.com');
row2.addCell('Viewer');

// Access a specific cell
const cell = table.getCell(1, 0); // row 1, col 0 → Alice
cell?.setBackground('#fffde7');
```

---

## Styling System

### Inline Styles via TawtElement Methods

All style methods are available on every component. See the full [API Reference](#api-reference) section for all methods.

```typescript
const el = new TawtElement('div')
    .setBackground('#1a1a2e')
    .setColor('#e0e0e0')
    .setFontSize(16)
    .setPadding(16, 24, 16, 24) // top right bottom left
    .setBorderRadius(8)
    .setWidth(300)
    .setHeight(200);
```

---

### TawtCSSClass — Reusable Classes

Define a style once and apply it to many elements. The CSS is lazily injected into a `<style>` tag in the `<head>` on first use.

```typescript
import {
    TawtCSSClass,
    CssDisplay,
    CssFlexDirection,
    CssBorderStyle,
} from 'tawt';

const cardStyle = new TawtCSSClass('card')
    .background('#fff')
    .padding(24)
    .borderRadius(12)
    .boxShadow('0 4px 12px rgba(0,0,0,0.1)')
    .display(CssDisplay.FLEX)
    .flexDirection(CssFlexDirection.COLUMN)
    .gap(16);

// Apply to multiple elements
const card1 = new TawtPanel().applyCSSClass(cardStyle);
const card2 = new TawtPanel().applyCSSClass(cardStyle);

// Auto-named class (tawt-cls-0, tawt-cls-1, ...)
const autoClass = new TawtCSSClass().color('#333').fontSize(14).fontWeight(600);
```

`TawtCSSClass` has a full mirror of all CSS properties:

```typescript
const myStyle = new TawtCSSClass()
    .width(100, '%')
    .minHeight(200, 'px')
    .margin(0, 'auto')
    .padding(16, 32, 16, 32)
    .border('1px solid #e8e8e8')
    .borderRadius(8)
    .opacity(0.9)
    .overflow(CssOverflow.HIDDEN)
    .cursor(CssCursor.POINTER)
    .zIndex(10);
```

---

### TawtCSSId — ID-Based Styles

Apply styles scoped to a specific element ID.

```typescript
import { TawtCSSId } from 'tawt';

const heroStyle = new TawtCSSId('hero-banner')
    .background('linear-gradient(135deg, #667eea, #764ba2)')
    .height('100vh')
    .display(CssDisplay.FLEX)
    .justifyContent(CssJustify.CENTER)
    .alignItems(CssAlign.CENTER);

const hero = new TawtPanel(undefined, 'hero-banner');
hero.applyCSSId(heroStyle);
```

---

### CSS Enums & Constants

tawt exports strongly-typed enums for all common CSS values:

```typescript
import {
    CssDisplay, // FLEX, BLOCK, INLINE, GRID, NONE, ...
    CssPosition, // STATIC, RELATIVE, ABSOLUTE, FIXED, STICKY
    CssFlexDirection, // ROW, COLUMN, ROW_REVERSE, COLUMN_REVERSE
    CssFlexWrap, // NOWRAP, WRAP, WRAP_REVERSE
    CssJustify, // START, END, CENTER, SPACE_BETWEEN, SPACE_AROUND, ...
    CssAlign, // STRETCH, START, END, CENTER, BASELINE, ...
    CssFontWeight, // NORMAL, BOLD, 100–900
    CssFontStyle, // NORMAL, ITALIC, OBLIQUE
    CssTextAlign, // LEFT, RIGHT, CENTER, JUSTIFY
    CssTextDecoration, // NONE, UNDERLINE, LINE_THROUGH, OVERLINE
    CssTextTransform, // NONE, UPPERCASE, LOWERCASE, CAPITALIZE
    CssWhiteSpace, // NORMAL, NOWRAP, PRE, PRE_WRAP, PRE_LINE
    CssBorderStyle, // SOLID, DASHED, DOTTED, NONE, ...
    CssOverflow, // VISIBLE, HIDDEN, SCROLL, AUTO
    CssCursor, // AUTO, POINTER, GRAB, TEXT, MOVE, ...
    CssBoxSizing, // CONTENT_BOX, BORDER_BOX
    CssColors, // RED, BLUE, GREEN, WHITE, BLACK, TRANSPARENT, ...
    CssTimingFunction, // EASE, LINEAR, EASE_IN, EASE_OUT, EASE_IN_OUT
} from 'tawt';
```

---

### CssMeasure Units

All size / position methods accept an optional unit from `CssMeasure`:

```typescript
import { CssMeasure } from 'tawt';

panel.setWidth(100, CssMeasure.PERCENT); // '100%'
panel.setHeight(50, CssMeasure.VH); // '50vh'
panel.setPadding(1.5, CssMeasure.REM); // '1.5rem'
panel.setFontSize(14, CssMeasure.PX); // '14px'
```

Available units: `PX`, `REM`, `EM`, `PERCENT` (`%`), `VH`, `VW`.

You can always pass a plain string or number instead:

```typescript
panel.setWidth('calc(100% - 48px)');
panel.setHeight('100vh');
panel.setFontSize(18); // treated as px by the browser
```

---

### transition() Helper

Build CSS transition strings declaratively:

```typescript
import { transition, CssTimingFunction, CssProperties } from 'tawt';

// transition(property, duration, timingFunction?, delay?)
const t = transition('all', 0.3, CssTimingFunction.EASE);
// → 'all 0.3s ease'

const t2 = transition(
    CssProperties.OPACITY,
    '200ms',
    CssTimingFunction.EASE_IN_OUT,
    0.1
);
// → 'opacity 200ms ease-in-out 0.1s'

// Use in CSS class or inline:
const hoverClass = new TawtCSSClass().setCSS(
    'transition',
    transition('all', 0.25, CssTimingFunction.EASE)
);

element.setCSS('transition', transition('transform', 0.3));
```

---

### CssFontLoader — Loading Fonts

Load Google Fonts or any external font without writing HTML:

```typescript
import { CssFontLoader } from 'tawt';

// Load a Google Font (async, non-blocking via <link> tag)
CssFontLoader.loadGoogleFont('Inter', [400, 600, 700]);
CssFontLoader.loadGoogleFont('Fira Code', [400]);

// Load any font URL directly
CssFontLoader.load(
    'https://fonts.googleapis.com/css2?family=Roboto&display=swap'
);

// Load via <link> tag (more performant than @import)
CssFontLoader.loadViaLink(
    'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;700&display=swap'
);

// Then use the font name in your styles
const bodyClass = new TawtCSSClass().fontFamily('Inter, sans-serif');
```

---

## Events

tawt provides typed event name constants grouped by category:

```typescript
import { Mouse, Key, Form } from 'tawt';

// Mouse events
element.on(Mouse.CLICK, (e) => {
    /* ... */
});
element.on(Mouse.DBL_CLICK, (e) => {
    /* ... */
});
element.on(Mouse.ENTER, (e) => {
    /* hover in */
});
element.on(Mouse.LEAVE, (e) => {
    /* hover out */
});
element.on(Mouse.DOWN, (e) => {
    /* ... */
});
element.on(Mouse.UP, (e) => {
    /* ... */
});

// Keyboard events
element.on(Key.DOWN, (e: Event) => {
    const ke = e as KeyboardEvent;
    if (ke.key === 'Enter') {
        /* ... */
    }
});
element.on(Key.UP, (e) => {
    /* ... */
});
element.on(Key.PRESS, (e) => {
    /* ... */
});

// Form events
input.on(Form.INPUT, (e) => {
    const val = (e.target as HTMLInputElement).value;
    console.log(val);
});
input.on(Form.CHANGE, (e) => {
    /* ... */
});

// Remove a listener
const handler = (e: Event) => console.log(e);
element.on(Mouse.CLICK, handler);
element.off(Mouse.CLICK, handler);
```

---

## HTTP Client — TawtHttp

`TawtHttp` is a fluent HTTP client built on the native Fetch API. It supports GET, POST, PUT, DELETE, and PATCH — with automatic JSON serialization, Content-Type detection, configurable timeout, and Bearer/Basic auth.

### Static Quick Methods

```typescript
import { TawtHttp, TawtHttpError } from 'tawt';

// Quick one-liner GET
const response = await TawtHttp.get<User[]>('https://api.example.com/users');
console.log(response.data); // typed as User[]
console.log(response.status); // 200
console.log(response.ok); // true

// Quick POST
await TawtHttp.post('https://api.example.com/posts', {
    title: 'Hello',
    body: 'World',
});

// Quick PUT
await TawtHttp.put('https://api.example.com/posts/1', { title: 'Updated' });

// Quick DELETE
await TawtHttp.delete('https://api.example.com/posts/1');

// Quick PATCH
await TawtHttp.patch('https://api.example.com/posts/1', { title: 'Patched' });
```

### Instance with Configuration

Use an instance when you want a shared base URL, headers, and timeout:

```typescript
const api = new TawtHttp()
    .baseUrl('https://api.example.com')
    .header('X-App-Version', '1.0.0')
    .headers({ 'Accept-Language': 'en', 'X-Source': 'tawt' })
    .timeout(10000); // 10 seconds

const users = await api.get<User[]>('/users');
const newUser = await api.post<User>('/users', {
    name: 'Alice',
    email: 'alice@example.com',
});
const updated = await api.put<User>('/users/1', { name: 'Alice Updated' });
await api.delete('/users/2');
```

### Authentication

```typescript
// Bearer token (JWT, OAuth, etc.)
const authApi = new TawtHttp()
    .baseUrl('https://api.example.com')
    .bearer('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');

// Basic auth
const basicApi = new TawtHttp()
    .baseUrl('https://api.example.com')
    .basic('myuser', 'mypassword');
```

### Error Handling — TawtHttpError

`TawtHttp` throws a `TawtHttpError` on non-2xx responses, timeouts, or network failures:

```typescript
import { TawtHttp, TawtHttpError } from 'tawt';

try {
    const res = await TawtHttp.get('https://api.example.com/secret');
    console.log(res.data);
} catch (error) {
    if (error instanceof TawtHttpError) {
        console.error('Status:', error.status); // e.g. 403
        console.error('Status Text:', error.statusText); // e.g. "Forbidden"
        console.error('URL:', error.url);
        console.error('Response body:', error.response);
        console.error('Message:', error.message);
    }
}
```

**TawtHttpResponse properties:**

| Property     | Type      | Description                         |
| ------------ | --------- | ----------------------------------- |
| `data`       | `T`       | Parsed response body (JSON or text) |
| `status`     | `number`  | HTTP status code                    |
| `statusText` | `string`  | HTTP status text                    |
| `headers`    | `Headers` | Native Response headers             |
| `ok`         | `boolean` | `true` if status is 200–299         |
| `url`        | `string`  | Final URL of the request            |

**Automatic behaviors:**

- JSON bodies are automatically serialized and `Content-Type: application/json` is set
- Response is parsed as JSON if `Content-Type` includes `application/json`, text otherwise
- Requests are automatically aborted after the configured timeout (default 30 seconds)
- `FormData` bodies are sent as-is without forcing `Content-Type`

---

## DOM Utilities

tawt exports low-level DOM helpers for edge cases:

```typescript
import { body, head, byId, byClass, byTag, byQuery, byQueryAll } from 'tawt';

// Get DOM references
const bodyEl = body(); // document.body
const headEl = head(); // document.head

// Query selectors
const el = byId('my-div'); // document.getElementById
const items = byClass('card'); // document.getElementsByClassName
const divs = byTag('div'); // document.getElementsByTagName
const el2 = byQuery('#app'); // document.querySelector
const all = byQueryAll('.item'); // document.querySelectorAll

// Create raw elements by tag name
import { TagNames } from 'tawt';
const input = document.createElement(TagNames.INPUT); // 'input'
const span = document.createElement(TagNames.SPAN); // 'span'
```

---

## Custom ID Generation

By default, tawt generates IDs like `tawt-uid-0`, `tawt-uid-1`, etc. You can customize this globally:

```typescript
import { TawtBase } from 'tawt';

// Use a custom prefix string
TawtBase.setAutoIdPattern('my-app-');
// → IDs: 'my-app-0', 'my-app-1', ...

// Use a custom generator function
TawtBase.setAutoIdPattern((i) => `component-${i.toString(16)}`);
// → IDs: 'component-0', 'component-1', 'component-a', ...
```

Call this **once** at the top of your entry file before creating any components.

---

## Extending Tawt — Creating Custom Components

The idiomatic way to build complex UI in tawt is to create your own classes:

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtTextField,
    TawtButton,
    TawtForm,
    TawtCSSClass,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssCursor,
} from 'tawt';

// Define reusable styles once
const cardStyle = new TawtCSSClass()
    .padding(24)
    .background('#fff')
    .borderRadius(12)
    .boxShadow('0 4px 12px rgba(0,0,0,0.1)')
    .flex(CssFlexDirection.COLUMN, CssJustify.START, CssAlign.STRETCH)
    .gap(16);

// Build a self-contained component by extending TawtPanel
export class LoginForm extends TawtPanel {
    private usernameField: TawtTextField;
    private passwordField: TawtTextField;

    constructor() {
        super();
        this.applyCSSClass(cardStyle).setWidth('360px');

        this.usernameField = new TawtTextField().setPlaceholder('Username');

        this.passwordField = new TawtTextField()
            .setAttribute('type', 'password')
            .setPlaceholder('Password');

        const submitBtn = new TawtButton('Sign In')
            .setPadding('10px 20px')
            .setBackground('#4f46e5')
            .setColor('#fff')
            .setBorderRadius('8px')
            .setCursor(CssCursor.POINTER);

        const form = new TawtForm()
            .addField(this.usernameField)
            .addField(this.passwordField)
            .addComponent(submitBtn);

        form.onSubmit(() => this.handleSubmit());
        this.add(form);
    }

    private handleSubmit() {
        const username = this.usernameField.getValue();
        const password = this.passwordField.getValue();
        console.log({ username, password });
    }
}

// Usage
const app = new TawtApplication();
app.add(new LoginForm());
app.mount();
```

You can override the `init()` lifecycle hook instead of using the constructor for component setup:

```typescript
export class MyWidget extends TawtPanel {
    protected init(): void {
        // Called automatically after construction and ID assignment
        this.setBackground('#fafafa').setPadding('16px');
        this.add(new TawtLabel('My Widget'));
    }
}
```

---

## API Reference

### Layout & Display

| Method                               | Description                                             |
| ------------------------------------ | ------------------------------------------------------- |
| `setDisplay(display)`                | Set `display` property (`CssDisplay.*`)                 |
| `setFlex(direction, justify, align)` | Set `display: flex` + direction, justify, align at once |
| `setFlexDirection(v)`                | Set `flex-direction`                                    |
| `setFlexWrap(v)`                     | Set `flex-wrap`                                         |
| `setJustifyContent(v)`               | Set `justify-content`                                   |
| `setAlignItems(v)`                   | Set `align-items`                                       |
| `setAlignSelf(v)`                    | Set `align-self`                                        |
| `setJustifySelf(v)`                  | Set `justify-self`                                      |
| `setJustifyItems(v)`                 | Set `justify-items`                                     |
| `setAlignContent(v)`                 | Set `align-content`                                     |
| `setFlexGrow(v)`                     | Set `flex-grow`                                         |
| `setFlexShrink(v)`                   | Set `flex-shrink`                                       |
| `setFlexBasis(v, unit?)`             | Set `flex-basis`                                        |
| `setOrder(v)`                        | Set `order`                                             |
| `setGap(v, unit?)`                   | Set `gap`                                               |

### Dimensions & Sizing

| Method                 | Description               |
| ---------------------- | ------------------------- |
| `setWidth(v, unit?)`   | Set `width`               |
| `setHeight(v, unit?)`  | Set `height`              |
| `setSize(w, h, unit?)` | Set both width and height |

### Spacing

| Method                                        | Description                                   |
| --------------------------------------------- | --------------------------------------------- |
| `setPadding(v, unit?)`                        | Set `padding` (shorthand or individual sides) |
| `setPadding(top, right, bottom, left, unit?)` | Set individual padding sides                  |
| `setMargin(v, unit?)`                         | Set `margin` (shorthand or individual sides)  |
| `setMargin(top, right, bottom, left, unit?)`  | Set individual margin sides                   |
| `setGap(v, unit?)`                            | Set `gap` for flex/grid                       |

### Positioning

| Method                | Description    |
| --------------------- | -------------- |
| `setPosition(v)`      | Set `position` |
| `setTop(v, unit?)`    | Set `top`      |
| `setRight(v, unit?)`  | Set `right`    |
| `setBottom(v, unit?)` | Set `bottom`   |
| `setLeft(v, unit?)`   | Set `left`     |

### Typography

| Method                             | Description          |
| ---------------------------------- | -------------------- |
| `setColor(v)` / `setForeground(v)` | Set text color       |
| `setBackground(v)`                 | Set background color |
| `setFontSize(v, unit?)`            | Set font size        |
| `setFontWeight(v)`                 | Set font weight      |
| `setFontFamily(v)`                 | Set font family      |
| `setTextAlign(v)`                  | Set text alignment   |
| `setTextDecoration(v)`             | Set text decoration  |
| `setTextTransform(v)`              | Set text transform   |
| `setWhiteSpace(v)`                 | Set `white-space`    |

### Borders

| Method                      | Description            |
| --------------------------- | ---------------------- |
| `setBorder(v)`              | Set `border` shorthand |
| `setBorderRadius(v, unit?)` | Set border radius      |
| `setBorderColor(v)`         | Set border color       |
| `setBorderStyle(v)`         | Set border style       |
| `setBorderWidth(v, unit?)`  | Set border width       |

### Attributes & State

| Method                      | Description                 |
| --------------------------- | --------------------------- |
| `setAttribute(name, value)` | Set an HTML attribute       |
| `getAttribute(name)`        | Get an HTML attribute value |
| `removeAttribute(name)`     | Remove an HTML attribute    |
| `setVisible(bool)`          | Toggle `display: none`      |
| `setEnabled(bool)`          | Toggle `disabled` attribute |
| `setCursor(v)`              | Set `cursor` property       |
| `setId(id)`                 | Set element ID              |
| `getId()`                   | Get element ID              |

### Content

| Method               | Description                             |
| -------------------- | --------------------------------------- |
| `setText(v)`         | Set `textContent`                       |
| `getText()`          | Get `textContent`                       |
| `setHTML(v)`         | Set `innerHTML`                         |
| `getHTML()`          | Get `innerHTML`                         |
| `getOuterHTML()`     | Get `outerHTML`                         |
| `getFormattedHTML()` | Get pretty-printed HTML (for debugging) |

### Hierarchy

| Method                 | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `add(child)`           | Append a `TawtElement`, `HTMLElement`, or string as a child |
| `addClass(name)`       | Add a CSS class name                                        |
| `removeClass(name)`    | Remove a CSS class name                                     |
| `applyCSSClass(class)` | Apply a `TawtCSSClass`                                      |
| `applyCSSId(cssId)`    | Apply a `TawtCSSId`                                         |

### Mounting

| Method                    | Description                                                               |
| ------------------------- | ------------------------------------------------------------------------- |
| `mount(destination?)`     | Mount element to the DOM at selector or `HTMLElement` (default: `'body'`) |
| `setCSS(property, value)` | Set any raw CSS property by name                                          |
| `getCSS(property)`        | Get a CSS property value                                                  |
| `on(event, handler)`      | Add an event listener                                                     |
| `off(event, handler?)`    | Remove an event listener                                                  |

---

## Complete Example

This example demonstrates a full-page app with navigation, a content grid, a form, an HTTP call, and custom components — all in pure TypeScript:

```typescript
import {
    TawtApplication,
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtGrid,
    TawtForm,
    TawtTextField,
    TawtList,
    TawtTable,
    TawtHttp,
    TawtHttpError,
    TawtCSSClass,
    CssFontLoader,
    CssFlexDirection,
    CssJustify,
    CssAlign,
    CssMeasure,
    CssCursor,
    CssColors,
    Mouse,
    transition,
} from 'tawt';

// 1. Load a Google Font
CssFontLoader.loadGoogleFont('Inter', [400, 600, 700]);

// 2. Define reusable styles
const cardStyle = new TawtCSSClass()
    .background('#fff')
    .padding(24)
    .borderRadius(12)
    .boxShadow('0 4px 12px rgba(0,0,0,0.08)')
    .flex(CssFlexDirection.COLUMN)
    .gap(12)
    .setCSS('transition', transition('box-shadow', 0.25));

// 3. Bootstrap the app
const app = new TawtApplication();
app.main
    .setBackground('#f4f6fb')
    .setFontFamily('Inter, sans-serif')
    .setPadding(32);

// 4. Navigation bar
const nav = new TawtPanel()
    .setBackground('#4f46e5')
    .setPadding(16, 32, 16, 32)
    .setFlex(CssFlexDirection.ROW, CssJustify.SPACE_BETWEEN, CssAlign.CENTER)
    .setMargin(0, 0, 32, 0);

nav.add(
    new TawtLabel('My App')
        .setColor(CssColors.WHITE)
        .setFontSize(22)
        .setFontWeight('700')
);

const navButtons = new TawtPanel()
    .setFlex(CssFlexDirection.ROW, CssJustify.END, CssAlign.CENTER)
    .setGap(16);

['Home', 'About', 'Contact'].forEach((name) => {
    navButtons.add(
        new TawtLabel(name)
            .setColor(CssColors.WHITE)
            .setCursor(CssCursor.POINTER)
            .on(Mouse.CLICK, () => console.log(`Navigate to ${name}`))
    );
});
nav.add(navButtons);

// 5. Main content grid
const grid = new TawtGrid();
grid.setGap(24).setWidth(100, CssMeasure.PERCENT);

const row = grid.addRow();

// Card 1: Form
const formCol = row.addColumn().applyCSSClass(cardStyle).setWeight(1);
formCol.add(new TawtLabel('Contact Us').setFontSize(20).setFontWeight('600'));

const nameField = new TawtTextField().setPlaceholder('Your name');
const emailField = new TawtTextField().setPlaceholder('Your email');
const form = new TawtForm()
    .addField(nameField)
    .addField(emailField)
    .addComponent(
        new TawtButton('Send')
            .setBackground('#4f46e5')
            .setColor('#fff')
            .setPadding('10px 20px')
            .setBorderRadius(8)
            .setCursor(CssCursor.POINTER)
    );
form.onSubmit(async () => {
    try {
        await TawtHttp.post('https://api.example.com/contact', {
            name: nameField.getValue(),
            email: emailField.getValue(),
        });
        formCol.add(new TawtLabel('✓ Sent!').setColor('green'));
    } catch (e) {
        if (e instanceof TawtHttpError) {
            formCol.add(new TawtLabel(`Error: ${e.status}`).setColor('red'));
        }
    }
});
formCol.add(form);

// Card 2: List
const listCol = row.addColumn().applyCSSClass(cardStyle).setWeight(1);
listCol.add(new TawtLabel('Features').setFontSize(20).setFontWeight('600'));
const ul = new TawtList();
[
    'Fluent API',
    'HTTP Client',
    'CSS System',
    'Components',
    'No dependencies',
].forEach((f) => ul.push(f));
listCol.add(ul);

// 6. Data table
const tableCard = new TawtPanel()
    .applyCSSClass(cardStyle)
    .setWidth(100, CssMeasure.PERCENT)
    .setMargin('24px 0 0');
tableCard.add(new TawtLabel('Data Table').setFontSize(20).setFontWeight('600'));

const table = new TawtTable().setWidth('100%').setBorder('1px solid #e8e8e8');
const thead = table.addRow();
['Name', 'Email', 'Status'].forEach((h) =>
    thead
        .addCell(h)
        .setFontWeight('bold')
        .setBackground('#f5f5f5')
        .setPadding('10px')
);
[
    ['Alice', 'alice@example.com', 'Active'],
    ['Bob', 'bob@example.com', 'Inactive'],
    ['Carol', 'carol@example.com', 'Active'],
].forEach(([name, email, status]) => {
    const tr = table.addRow();
    tr.addCell(name).setPadding('10px');
    tr.addCell(email).setPadding('10px');
    tr.addCell(status)
        .setPadding('10px')
        .setColor(status === 'Active' ? 'green' : '#999');
});
tableCard.add(table);

// 7. Assemble and mount
app.add(nav);
app.add(grid);
app.add(tableCard);
app.mount();
```

---

## License

[MIT](./LICENSE) © Nicolas Debacher
