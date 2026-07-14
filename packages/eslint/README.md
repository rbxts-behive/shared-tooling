# @behive/eslint-config

Shared eslint configs used across @behive projects.

## Usage

```sh
npm install -D @behive/eslint-config
```

For roblox-ts projects, also install the roblox plugin:

```sh
npm install -D eslint-plugin-roblox-ts
```

Extend the config in your `eslint.config.mjs`:

```js
import config from '@behive/eslint-config/roblox-ts.js'

export default config(import.meta.dirname)
```

Passing `import.meta.dirname` sets [`tsconfigRootDir`](https://typescript-eslint.io/packages/parser/#tsconfigrootdir), so tsconfig resolution works regardless of the directory eslint is invoked from.

## Configs

- `node.js` — base config for node projects.
- `roblox-ts.js` — base config for [roblox-ts](https://roblox-ts.com/) projects.
