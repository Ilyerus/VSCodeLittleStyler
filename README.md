# Little Styler

A Visual Studio Code extension for formatting C++ source code.

Repository: https://github.com/Ilyerus/VSCodeLittleStyler

## Features

### Formatting

**Shift + Alt + F** — formats the current C++ file.

The extension supports:

- formatting arithmetic and logical operators;
- handling compound operators (`==`, `!=`, `+=`, `-=`, `&&`, etc.);
- handling `++` and `--`;
- handling parentheses, square brackets, and curly braces;
- removing unnecessary spaces;
- removing empty lines;
- preserving single-line comments `//`;
- preserving multi-line comments `/* ... */`;
- preserving string and character literals;
- handling preprocessor directives (`#include`, `#define`, etc.).

### Commenting

**Ctrl + Shift + C** — comments the selected code.

Each line of the selected fragment is prefixed with `//`.

### Uncommenting

**Ctrl + Shift + X** — uncomments the selected code.

The extension removes `//` from the beginning of lines in the selected fragment.

## Limitations

The extension is a text-based formatter and does not perform full C++ syntax analysis.

Some complex C++ constructions may be formatted incorrectly, for example expressions involving unary operators or unusual syntax.

The extension does not check the code for syntax errors.

Preprocessor directives are preserved without modification.

Commenting uses `//` and does not create block comments `/* ... */`.

## Installation

### Installing from VSIX

To build the extension package, run:

```bash
npm install
npm run package
```

After successful compilation, a `.vsix` file will be created in the project directory.

For example:

```text
vs-code-little-styler-1.0.0.vsix
```

To install the extension:

1. Open Visual Studio Code.
2. Open the **Extensions** panel.
3. Click `...` in the top-right corner.
4. Select **Install from VSIX...**.
5. Select the generated `.vsix` file.
6. Reload Visual Studio Code if required.

After installation, Little Styler works as a regular VS Code extension. It does not require **F5**, the **Extension Development Host**, or a running terminal.

### Updating the Extension

If the extension source code is changed, build a new package:

```bash
npm run package
```

Then install the new `.vsix` file using **Install from VSIX...** again.

## Building from Source

### Requirements

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)

### Installing Dependencies

```bash
npm install
```

### Compiling

```bash
npm run compile
```

After compilation, the extension can be launched in development mode by pressing **F5**.

Visual Studio Code will open a separate **Extension Development Host** window where the extension can be tested.

### Building a VSIX Package

```bash
npm run package
```

This command:

1. compiles the TypeScript source code;
2. creates a `.vsix` extension package.

The generated package can then be installed in a regular Visual Studio Code instance.

## Architecture

The main extension logic is located in `src/extension.ts`.

### `formatText()`

The main formatting method.

It processes the source code character by character and determines whether the current fragment is:

- regular code;
- a string literal;
- a character literal;
- a single-line comment;
- a multi-line comment;
- a preprocessor directive.

The corresponding formatting rules are applied depending on the type of fragment.

### `commentText()`

Adds `//` to the beginning of each line in the selected fragment.

### `uncommentText()`

Removes `//` from the beginning of lines in the selected fragment.

### `activate()`

The extension activation function.

It:

- registers the C++ document formatter;
- registers comment and uncomment commands;
- adds the commands to the extension subscriptions.

## VS Code API

The extension uses the following Visual Studio Code API features:

- `registerDocumentFormattingEditProvider()` — registers the custom formatter;
- `getText()` — gets the document contents;
- `Range` — defines the range of text to be modified;
- `TextEdit` — replaces the original text;
- `registerCommand()` — creates custom commands;
- `editor.edit()` — modifies the selected text.

## Project Structure

```text
vs-code-little-styler/
├── src/
│   └── extension.ts
├── out/
│   └── extension.js
├── package.json
├── tsconfig.json
└── README.md
```

## Keyboard Shortcuts

| Action | Shortcut |
|---|---|
| Format document | `Shift + Alt + F` |
| Comment selection | `Ctrl + Shift + C` |
| Uncomment selection | `Ctrl + Shift + X` |

## Repository

The source code is available on GitHub:

https://github.com/Ilyerus/VSCodeLittleStyler.git