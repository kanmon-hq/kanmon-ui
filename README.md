# @kanmon-hq/kanmon-ui

Shared Vue 3 UI components for the Kura, Portico, and Tollgate interfaces.

Import the shared stylesheet once in the custom element's Shadow DOM stylesheet:

```css
@import "@kanmon-hq/kanmon-ui/style.css";
```

Then import the components in Vue:

```ts
import { KanmonButton, KanmonModal, KanmonStatCard } from "@kanmon-hq/kanmon-ui";
```

## Components

- `KanmonButton`: consistent button variants and sizes.
- `KanmonInput`: shared text, password, number, and search input styling.
- `KanmonTabs`: accessible shared tab navigation.
- `KanmonAlert`: shared success, error, warning, and information notices.
- `KanmonModal`: accessible modal surface with header, body, and footer slots.
- `KanmonPanel`: common bordered surface for forms and data tables.
- `KanmonStatCard`: shared dashboard metric card with accent colors and slots.

## Development

```bash
npm install
npm run build
```

## Component catalog

Run Storybook locally to explore component variants and interactions:

```bash
npm run storybook
```

Create a static Storybook build with:

```bash
npm run build-storybook
```

The static output is written to `storybook-static`. It can be hosted on GitHub
Pages after repository deployment settings are configured; this repository
does not currently publish it automatically.

The release workflow publishes the package to GitHub Packages and npmjs. To install from GitHub Packages, configure the `@kanmon-hq` scope in `.npmrc`:

```ini
@kanmon-hq:registry=https://npm.pkg.github.com
```

```bash
npm install @kanmon-hq/kanmon-ui
```
