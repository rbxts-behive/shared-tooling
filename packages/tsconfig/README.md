# @behive/tsconfig

Shared tsconfigs used across @behive projects.

## Usage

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

## Configs

- `roblox-ts.json` — base config for [roblox-ts](https://roblox-ts.com/) projects.
