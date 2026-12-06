# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Authoring method pages

Every card links to a static-host-friendly URL such as
`#/method/mean-quality`. Keep existing slugs in `src/App.jsx` stable when
renaming a card.

Add `src/methods/<slug>.jsx` to fill in one method. Its default export is an
object with a `sections` array of `{ title, body }` entries, where `body`
is authored JSX. The draft headings are suggested defaults. Use the headings
and order that fit the method.

Use native MathML inside a `<div className="method-formula">` for display
formulas. Give each formula a spoken equivalent with an `aria-label` on
`<math>` and explain its meaning in the surrounding text. For illustrations,
import a local image into the method module and render it in a `<figure>`
with an `<img alt="…">` and an optional `<figcaption>`. Use ordinary JSX
and text rendering. Keep raw HTML out of description modules.

The optional `references` array takes `{ citation, url }` entries in the
order supplied. Write human-readable citation text and use an HTTP(S) DOI
URL or source URL when available. The page supplies the References heading.
