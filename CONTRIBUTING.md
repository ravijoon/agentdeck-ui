# Contributing

Issues and pull requests are welcome.

- Keep components small, typed and dependency-light. Use the existing tokens (`bg-surface-*`, `text-fg-*`, `border-line-*`) instead of raw colors, so light and dark both work.
- Run `npm run build` before opening a pull request. It type-checks and builds the docs page.
- Add new components to `src/index.ts` and show them in `src/demo/App.tsx`.
