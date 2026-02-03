# TAWT (Typescript Abstract Window Toolkit)

> A modern, lightweight, Swing-inspired library for building web user interfaces with a **fluent, object-oriented API**.

TAWT brings the structure of component-based development to the DOM, wrapped in the safety of TypeScript. It is designed for developers who prefer **classes over templates** and **method chaining over CSS files**.

> [!WARNING]
> **This project is currently under active development.**

## ✨ Features

- **Object-Oriented**: Build UIs with classes like `TawtButton`, `TawtPanel`.
- **Fluent API**: Chain methods continuously (e.g., `.width(100).height(50).click(...)`).
- **Type Safety**: Fully typed CSS properties (no more string typos!).
- **Reuse with Classes**: Define `TawtCSSClass` once, apply it everywhere.
- **Micro-Framework**: Zero dependencies (jQuery has been removed).

---

## 📦 Installation

```bash
npm install tawt
```

---

## 🚀 Quick Start

### 1. Simple Component

All components inherit from `TawtElement`. Styling is done via fluent methods that map directly to CSS properties but with type checking.

```typescript
import { TawtButton, CssColors } from 'tawt';

const btn = new TawtButton('Click Me', () => alert('Hello!'))
    .setPadding(12)
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE) // Text color
    .setBorderRadius(4)
    .setCursor('pointer');
```

### 2. Layouts (Flexbox)

`TawtPanel` is your main container. It has shorthand helpers for Flexbox.

```typescript
import { TawtPanel, CssFlexDirection, CssAlign, CssJustify } from 'tawt';

const card = new TawtPanel()
    .setFlex(CssFlexDirection.COLUMN, CssJustify.CENTER, CssAlign.CENTER)
    .setGap(20)
    .setPadding(30)
    .setBackground('#f9f9f9');
```

---

## 🎨 Reusable Styles ("Single Class" Example)

Instead of setting styles on every object, you can define a **Single Class** (`TawtCSSClass`) and apply it to multiple components. This is equivalent to defining a `.class` in a CSS file.

### Example: Primary Button Class

```typescript
import { TawtCSSClass, TawtButton, CssColors, CssCursor } from 'tawt';

// 1. Define the Class (Reusable Style)
const primaryBtnStyle = new TawtCSSClass('primary-btn')
    .setBackground(CssColors.BLUE)
    .setColor(CssColors.WHITE)
    .setPadding(12, 24) // Top/Bottom, Left/Right
    .setBorderRadius(6)
    .setCursor(CssCursor.POINTER)
    .setFontWeight('bold');

// 2. Apply it to Components
const loginBtn = new TawtButton('Login');
loginBtn.applyCSSClass(primaryBtnStyle);

const signupBtn = new TawtButton('Sign Up');
signupBtn.applyCSSClass(primaryBtnStyle);

// 3. Chain local overrides if needed
signupBtn.setBackground(CssColors.GREEN); // Override just background
```

This approach keeps your code DRY (Don't Repeat Yourself) while maintaining the type safety of TypeScript.

---

## 📚 Core Concepts

### TawtElement

Base class for everything.

- `.setCSS(prop, value)`: Low-level access.
- `.width()`, `.height()`, `.color()`: Fluent shortcuts.
- `.on('click', handler)`: Event handling.

### TawtPanel

A container `div` that simplifies layout.

- `.setFlex()`: Rapidly configure flexbox.
- `.add(component)`: Append children.

### TawtCSSClass vs TawtCSSId

- **`TawtCSSClass`**: Reusable style, compiles to a CSS class (`.classname`).
- **`TawtCSSId`**: Unique style, compiles to a CSS ID (`#idname`).

---

## 🛠️ Setup for Vanilla Project

If you aren't using a framework, just import your main script in `index.html`:

```html
<body>
    <script type="module" src="/src/main.ts"></script>
</body>
```

And in `main.ts`:

```typescript
import { TawtApplication, TawtPanel } from 'tawt';

const app = new TawtApplication();
const main = new TawtPanel().setText('Hello World');

app.add(main);
app.mount();
```

---

## 🤝 Contributing

Contributions are welcome! Please submit a Pull Request.

## 📄 License

MIT
