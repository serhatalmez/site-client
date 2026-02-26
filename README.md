# Translations Guide

#####

## Regular Text Translation

For simple text translations without variables:

```jsx
import { Trans as TransMacro } from "@lingui/react/macro";

<TransMacro id="battle.header.battles">Battles</TransMacro>;
```

## Text with Variables

When you need to include dynamic content in your translations:

```jsx
import { Trans as TransMacro } from "@lingui/react/macro";

<Trans id="affiliate.code_changed">
  Affiliate code changed to {code} successfully!
</Trans>;
```

## Direct i18n Usage

For cases where you can't use the `Trans` component (e.g., placeholders), use the `i18n` object directly:

```jsx
import { i18n } from "@lingui/core";

// Simple usage
placeholder={i18n._({
  id: "case.sel.search.placeholder",
  message: "Search for cases...",
})}

// With variables
{i18n._(modeTextConfig.label)}
```

## Constants and Static Files

For translations in constant files that are initialized before i18n, use the `msg` macro:

```jsx
import { msg } from "@lingui/core/macro";

const config = {
  label: msg`Low Risk`,
};
```

## Workflow Commands

### 1. Extract Translations

Extract all translation strings and create/update `.po` files:

```bash
npm run lextract
```

This command scans your code for translation IDs and generates the necessary PO files.

### 2. Add Translations

After extraction, edit the `.po` files and add translations for empty `msgstr` entries:

```po
msgid "battle.header.battles"
msgstr "Battles"  # Add your translation here
```

### 3. Compile Translations

Generate JavaScript files from the translated `.po` files:

```bash
npm run lcompile
```
