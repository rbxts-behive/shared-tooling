# @behive/tsconfig

Shared tsconfigs used across @behive projects.

## Usage

### roblox-ts projects

```sh
npm install -D @behive/tsconfig @rbxts/types @rbxts/compiler-types
```

Extend the config in your `tsconfig.json`:

```json
{
  "extends": "@behive/tsconfig/roblox-ts.json"
}
```

> Requires TypeScript 5.5+ (uses `${configDir}` for `typeRoots` resolution).

### Node.js packages

```sh
npm install -D @behive/tsconfig @types/node
```

Extend the config and set your own paths in your `tsconfig.json`:

```json
{
  "extends": "@behive/tsconfig/node.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "out"
  },
  "include": ["src"]
}
```

> ESM-first: set `"type": "module"` in your `package.json` (or use `.mts` files) — `verbatimModuleSyntax` rejects ESM syntax in CommonJS files.

## Configs

- `base.json` — environment-agnostic rules shared by all configs (strictness, casing consistency, JSON modules, incremental builds). Both configs below extend it; you normally don't extend it directly.
- `roblox-ts.json` — base config for [roblox-ts](https://roblox-ts.com/) projects.
- `node.json` — base config for Node.js (24+) packages built with `tsc`. Emits declarations, declaration maps, and source maps by default.
