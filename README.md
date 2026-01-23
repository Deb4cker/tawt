# TAWT (Typescript Abstract Window Toolkit)

> A lightweight, Swing-inspired TypeScript library for building web user interfaces with a fluent, object-oriented API.

TAWT brings the organized, object-oriented approach of Java Swing to the modern web, wrapped in the safety and developer experience of TypeScript. It leverages jQuery for DOM manipulation but provides a cleaner, component-based abstraction layer.

## ✨ Features

- **Object-Oriented Design**: Build your UI with classes like `TawtButton`, `TawtLabel`, and `TawtPanel`.
- **Fluent API**: Chain methods for setting properties, styles, and event listeners (e.g., `.setText("Click Me").onClick(...)`).
- **Type Safety**: Written in TypeScript with full type definitions.
- **Flexbox Made Easy**: Built-in helpers for Flexbox layouts (`.setFlex()`, `.setFlexGrow()`, etc.).
- **CSS Abstractions**: Manage styles via a structured API without juggling raw CSS strings.

## 📦 Installation

```bash
npm install tawt
```

_Note: jQuery is a peer dependency._

## 🚀 Usage

Here is a simple example of how to create a basic application with a label and a button:

```typescript
import {
    TawtApplication,
    TawtButton,
    TawtLabel,
    TawtPanel,
    CssAlign,
} from 'tawt';

// Initialize the application (automatically attaches to the body)
const app = new TawtApplication();

// Create a panel to hold our components
const mainPanel = app.getMainPanel();

// Configure layout (Flexbox)
mainPanel.setFlex(undefined, undefined, CssAlign.CENTER);

// Create components
const titleLabel = new TawtLabel('Welcome to TAWT!')
    .setFontSize('2rem')
    .setMargin(20);

const actionButton = new TawtButton('Click Me', () => {
    alert('Button Clicked!');
})
    .setPadding(10)
    .setBackground('#007bff')
    .setColor('white')
    .setBorderRadius(5);

// Add components to the main panel
mainPanel.add(titleLabel);
mainPanel.add(actionButton);
```

## 🧩 Core Components

### `TawtElement`<`TagName`>

The base class for all components. Provides methods for:

- **Styling**: `setCSS`, `setVisible`, `setBackground`, `setColor`...
- **Layout**: `setFlex`, `setWidth`, `setHeight`, `setMargin`, `setPadding`...
- **Events**: `on`, `off`, `onClick`...

### `TawtButton`

A clickable button component.

```typescript
new TawtButton('Submit').onClick((e) => console.log(e));
```

### `TawtTextField`

A text input field.

```typescript
const input = new TawtTextField()
    .setPlaceholder('Enter your name')
    .setValue('John Doe');

console.log(input.getValue());
```

### `TawtLabel`

A simple text display component (renders as a `<span>`).

```typescript
new TawtLabel('Hello World').setFontWeight('bold');
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT
