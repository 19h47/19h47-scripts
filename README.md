# 19h47-scripts

## Installation

Requires Node.js 22.22.3, 24.15 or later.

```
pnpm add 19h47/19h47-scripts
```

## Usage

```
pnpm 19h47-scripts dev
```

```
pnpm 19h47-scripts prod
```

## Folder `src`

```
node_modules
src
├── fonts
│   └── font.woff2
├── icons
│   └── icon.svg
├── img
│   ├── jpg
│	│   └── img.jpg
│   ├── png
│	│   └── img.png
│   └── svg
│	    └── img.svg
├── scripts
│   └── app.js
├── stylesheets
│   ├── styles.scss
│	└── styles.css
└── index.js
package.json
tailwind.config.js
```

## Stylesheets

By default, `.scss` files go through Sass, Autoprefixer, cssnano and, in production, PurgeCSS.

When the project declares `tailwindcss` (4 or later) in its `package.json`, `.css` files go through Tailwind CSS and cssnano instead. The stylesheet loads Tailwind, and the JavaScript configuration if there is one:

```css
@import 'tailwindcss';
@config '../../tailwind.config.js';
```

## Vue

When the project declares `vue` (3 or later) in its `package.json`, `.vue` files are compiled with `vue-loader`.

## Lint

Scripts are linted with ESLint 10 and the Airbnb rules, from the tool's `eslint.config.js`. A lint error fails the production build.

## Migration from 0.0.0-beta.28

- Node.js 22.22.3, 24.15 or later is required.
- Tailwind CSS 4: declare `tailwindcss` in the project's `package.json` (a `tailwind.config.js` no longer switches to Tailwind), and migrate the stylesheets, for example with `npx @tailwindcss/upgrade`. Keep the JavaScript configuration with `@config`.
- Vue: only Vue 3 is supported; declare `vue` in the project's `package.json`.
- ESLint: the configuration moves from `.eslintrc.js` to `eslint.config.js`, with the same Airbnb rules; `@babel/eslint-parser` is no longer used.
- Babel 8: `import 'core-js'` still loads the polyfills the targets need, through `babel-plugin-polyfill-corejs3`.

## Inspiration

This is inspired by [`react-scripts`](https://github.com/facebook/create-react-app/tree/main/packages/react-scripts) and [`kcd-scripts`](https://github.com/kentcdodds/kcd-scripts).
