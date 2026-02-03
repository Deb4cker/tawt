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

## 🚀 Usage

You can use TAWT in two ways: **Direct Imports** (Recommended for performance/production) or **Registry Usage** (Rapid prototyping).

### 1. Direct Imports (Recommended)

Better for Tree Shaking and performance.

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    CssColors,
    CssMeasure,
    CssDisplay,
    CssJustify,
    CssAlign,
    CssFlexDirection,
} from 'tawt';

const app = new TawtPanel();
app.setSize(100, CssMeasure.VW, 100, CssMeasure.VH)
    .setBackground(CssColors.WHITE)
    .setDisplay(CssDisplay.FLEX)
    .setFlexDirection(CssFlexDirection.COLUMN)
    .setJustifyContent(CssJustify.CENTER)
    .setAlignItems(CssAlign.CENTER);

const label = new TawtLabel('Hello from TAWT!')
    .setFontSize(32, CssMeasure.PX)
    .setColor(CssColors.BLACK);

const button = new TawtButton('Click Me', () => {
    label.setText('You clicked the button!');
    label.setColor(CssColors.BLUE);
})
    .setPadding(10, CssMeasure.PX)
    .setBackground(CssColors.LIGHT_GRAY)
    .setBorderRadius(4, CssMeasure.PX);

app.add(label);
app.add(button);

// Mount to DOM
app.mount(); // Defaults to body
```

### 2. Registry Usage (Quick Prototyping)

Access everything from a single `tawt()` function.

```typescript
import { tawt } from 'tawt';

// Destructure components and CSS helpers
const {
    components: {
        tawtPanel: TawtPanel,
        tawtLabel: TawtLabel,
        tawtButton: TawtButton,
    },
    css: {
        cssProperties: { CssColors, CssMeasure },
    },
} = tawt();

const app = new TawtPanel();
// ... usage is the same from here
```

## 🧩 Core Components

### `TawtElement`<`TagName`>

The base class for all components. Provides methods for:

- **Styling**: `setCSS`, `setVisible`, `setBackground`, `setColor`...
- **Layout**: `setFlex`, `setWidth`, `setHeight`, `setMargin`, `setPadding`...
- **Events**: `on`, `off`, `onClick`...
- **Mounting**: `mount()` (attach to body), `mount('#app')`...

### `TawtButton`

A clickable button component.

```typescript
new TawtButton('Submit').onClick((e) => console.log(e));
```

### `TawtTextField`

A text input field.

```typescript
const input = new TawtTextField()
    .setAttribute('placeholder', 'Enter your name')
    .setValue('John Doe');

console.log(input.getValue());
```

### `TawtLabel`

A simple text display component (renders as a `<span>` or other textual tag).

```typescript
new TawtLabel('Hello World').setFontWeight('bold');
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT
