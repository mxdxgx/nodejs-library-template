# Node.js Library Template

A small TypeScript library template with strict compilation, declarations,
unit tests, coverage enforcement, linting, and automated security checks.

## Requirements

- Node.js 22.12 or newer
- npm

## Development

Install the exact locked dependency tree and run every quality gate:

```bash
npm ci
npm run check
```

`npm run check` performs linting, strict TypeScript checking, tests, a hard
100% coverage check for statements, branches, functions, and lines, and an
npm audit that fails on any known vulnerability.

Useful commands:

```bash
npm run build
npm test
npm run lint
npm run format:check
npm run pack:check
```

`npm run build` writes JavaScript, source maps, declarations, and declaration
maps to `dist/`. `npm run pack:check` displays the exact files that would be
published without creating or publishing a package.

## Consuming the build

After building, the CommonJS entry point and its declaration file are:

```text
dist/index.js
dist/index.d.ts
```

Example:

```javascript
const { ExampleComponent } = require("library-template");

const value = await new ExampleComponent().exampleOperation();
```

## Continuous integration

GitHub Actions runs the complete validation and package-content checks on
Node.js 22 and 24 for every pull request and push to `master`.

## License

MIT
