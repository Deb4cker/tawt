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

Define an element where your app will mount (e.g., `<div id="app"></div>`).

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My TAWT App</title>
    </head>
    <body>
        <div id="app"></div>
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
const app = new TawtPanel();
// ... (add components to app)

// Mount to body (default)
app.mount();

// OR Mount to a specific selector
app.mount('#app');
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

---

## 💡 Comprehensive Example: Login Form

Putting it all together: nested layouts, reusable styles, attributes, and dynamic logic.

```typescript
import {
    TawtPanel,
    TawtLabel,
    TawtButton,
    TawtTextField,
    CssColors,
    CssMeasure,
    CssDisplay,
    CssJustify,
    CssAlign,
    CssFlexDirection,
    CssBorderStyle,
    CssCursor,
    CssFontWeight,
    TawtCSSClass,
    CssBoxSizing,
    Mouse,
} from 'tawt';

// --- Defines Reusable Styles ---
const inputStyle = new TawtCSSClass();
inputStyle.padding = '12px';
inputStyle.border = '1px solid #e2e8f0';
inputStyle.borderRadius = '6px';
inputStyle.fontSize = '16px';
inputStyle.width = '100%';
inputStyle.boxSizing = CssBoxSizing.BORDER_BOX;

const buttonStyle = new TawtCSSClass();
buttonStyle.padding = '12px';
buttonStyle.backgroundColor = CssColors.BLUE;
buttonStyle.color = CssColors.WHITE;
buttonStyle.fontWeight = CssFontWeight.BOLD;
buttonStyle.borderRadius = '6px';
buttonStyle.cursor = CssCursor.POINTER;
buttonStyle.border = CssBorderStyle.NONE;
buttonStyle.textAlign = CssAlign.CENTER;

// --- Root Application Container ---
const app = new TawtPanel();
app.setSize(100, CssMeasure.VW, 100, CssMeasure.VH)
    .setBackground(CssColors.WHITESMOKE)
    .setDisplay(CssDisplay.FLEX)
    .setJustifyContent(CssJustify.CENTER)
    .setAlignItems(CssAlign.CENTER);

// --- Login Card ---
const card = new TawtPanel()
    .setSize('400px', 'auto')
    .setBackground(CssColors.WHITE)
    .setPadding(30, CssMeasure.PX)
    .setBorderRadius(12, CssMeasure.PX)
    .setFlex(CssFlexDirection.COLUMN, CssJustify.START, CssAlign.STRETCH)
    .setGap(15, CssMeasure.PX)
    .setCSS('box-shadow', '0 4px 6px -1px rgba(0,0,0,0.1)');

// --- Components ---
const title = new TawtLabel('Welcome Back')
    .setFontSize(24, CssMeasure.PX)
    .setFontWeight(CssFontWeight.BOLD)
    .setTextAlign(CssAlign.CENTER)
    .setColor('#333')
    .setMargin(0, 0, 10, 0, CssMeasure.PX);

const usernameInput = new TawtTextField(undefined, inputStyle)
    .setPlaceholder('Username')
    .setAttribute('autocomplete', 'username');

const passwordInput = new TawtTextField(undefined, inputStyle)
    .setPlaceholder('Password')
    .setAttribute('type', 'password')
    .setAttribute('autocomplete', 'current-password');

const loginButton = new TawtButton('Sign In', () => {
    const user = usernameInput.getValue();
    const pass = passwordInput.getValue();

    if (user && pass) {
        loginButton
            .setText('Submitting...')
            .setEnabled(false)
            .setCursor(CssCursor.WAIT);

        // Allow UI to update before alerting
        setTimeout(() => {
            alert(`Logging in as: ${user}`);

            // Revert state after alert is closed (and flow continues)
            loginButton
                .setText('Sign In')
                .setEnabled(true)
                .setCursor(CssCursor.POINTER);
        }, 10);
    } else {
        alert('Please fill in all fields');
        usernameInput.setBorderColor(CssColors.RED);
    }
})
    .applyCSSClass(buttonStyle)
    .on(Mouse.ENTER, (e) => ((e.target as HTMLElement).style.opacity = '0.9'))
    .on(Mouse.LEAVE, (e) => ((e.target as HTMLElement).style.opacity = '1'));

// --- Assembly ---
card.add(title);
card.add(usernameInput);
card.add(passwordInput);
card.add(loginButton);

app.add(card);

// --- Mount ---
app.mount('#app');
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT
