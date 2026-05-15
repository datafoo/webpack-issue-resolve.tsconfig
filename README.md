# Reproduction repository

This is to reproduce an issue with webpack [`resolve.tsconfig`](https://webpack.js.org/configuration/resolve/#resolvetsconfig).

## Reproduction steps

- Pull up developement environment with nix

  ```bash
  nix develop
  ```

- Install npm dependencies

  ```bash
  npm --prefix assets install
  ```

- Notice the deploy failure due to `resolve.tsconfig: true`

  ```bash
  npm --prefix assets run deploy
  ```

## Result

```bash
$ nix develop

$ nix# npm --prefix assets install

added 424 packages, and audited 427 packages in 12s

55 packages are looking for funding
  run `npm fund` for details

2 high severity vulnerabilities

To address all issues, run:
  npm audit fix

Run `npm audit` for details.

$ nix# npm --prefix assets run deploy

> deploy
> webpack --mode production

assets by status 639 bytes [cached] 1 asset
./js/App.tsx 230 bytes [built] [code generated]

ERROR in ./js/App.tsx 1:0-26
Module not found: Error: ENOENT: no such file or directory, open '/home/me/dev/playground/elixir/phoenix/myapp/assets/js/tsconfig.json'

ERROR in ./js/App.tsx 2:0-46
Module not found: Error: ENOENT: no such file or directory, open '/home/me/dev/playground/elixir/phoenix/myapp/assets/js/tsconfig.json'

webpack 5.106.2 compiled with 2 errors in 782 ms

$ nix# node --version
v24.15.0

$ nix# npm --version
11.12.1

```
