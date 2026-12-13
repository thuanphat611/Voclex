# Voclex

Voclex is a browser extension for translating text and looking up dictionary definitions without leaving the current page.

## Features

- Automatic text translation through Puter.js
- Source and target language selection with circular country flags
- 250-character source text limit
- Copy buttons for source text and translations
- Loading, success, empty, and error states
- Dictionary lookup from selected webpage text
- Word pronunciations, parts of speech, senses, forms, quotes, synonyms, and antonyms
- Dictionary context-menu action
- Back and close controls in the dictionary popup

## Dictionary lookup

Select text on a webpage, right-click it, and choose **Look up in Voclex Dictionary**.

Voclex opens the extension popup and displays the selected word using dictionary data. The implementation supports Wiktionary-style responses and falls back to the Free Dictionary API.

## Development

### Requirements

- Node.js 18 or newer
- Yarn Classic

### Install dependencies

```bash
 yarn install
```

### Start the development server

```bash
yarn dev
```

### Run checks

```bash
yarn lint
yarn format:check
yarn build
```

## Load in a browser

1. Run `yarn build`.
2. Open the browser extension management page.
3. Enable developer mode.
4. Choose **Load unpacked**.
5. Select the `dist` directory.

## Available scripts

- `yarn dev` — start the Vite development server
- `yarn build` — type-check and build the extension
- `yarn lint` — run ESLint
- `yarn lint:fix` — automatically fix ESLint issues
- `yarn format` — format the project with Prettier
- `yarn format:check` — verify Prettier formatting
- `yarn preview` — preview the built popup

## Project structure

```text
public/
  background.js       Extension context-menu background worker
  manifest.json       Chrome Manifest V3 configuration
  icon.svg            Source translation icon
  icons/              Generated extension PNG icons
src/
  features/
    dictionary/       Dictionary popup UI
    translator/       Translator popup UI
  services/
    dictionary/       Dictionary API types and lookup service
    translation/      Puter translation service
  popup/              Popup entry point and global styles
  shared/             Shared icons and UI primitives
```

## APIs and services

- [Puter.js](https://developer.puter.com/tutorials/free-unlimited-translation-api/) for translations
- [Wiktionary REST API](https://www.wiktionary.org/) for dictionary definitions
- [Free Dictionary API](https://dictionaryapi.dev/) as a fallback source

## Tooling

- React
- TypeScript
- Vite
- ESLint
- Prettier
- Husky
- lint-staged
- patch-package
