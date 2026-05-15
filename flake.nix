{
  description = "My app";

  inputs = {
    nixpkgs = { url = github:NixOS/nixpkgs/nixos-25.11; };
    nixpkgs-unstable = { url = github:NixOS/nixpkgs/nixos-unstable; };
    utils = { url = github:numtide/flake-utils; };
  };

  outputs = { self, nixpkgs, nixpkgs-unstable, utils }:
    let
      supportedSystems = [
        "aarch64-linux"
        "x86_64-linux"
      ];
    in
    utils.lib.eachSystem supportedSystems (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        pkgsUnstable = nixpkgs-unstable.legacyPackages.${system};

        vscodeWithExtension = pkgs.vscode-with-extensions.override {
          vscode = pkgs.vscodium;
          vscodeExtensions = with pkgs.vscode-extensions; [
            bbenoist.nix
            biomejs.biome
          ];
        };

        buildInputs = [
          pkgs.nodejs_24
        ];

        basePackages = buildInputs ++ [
          pkgsUnstable.biome
        ];
      in
      {
        devShells = {

          default = pkgs.mkShell {
            buildInputs = basePackages ++ [
              pkgs.bashInteractive
              vscodeWithExtension
            ];

            shellHook = ''
              export ROOT_DIR="$PWD"
              export LANG=C.UTF-8
              # Typescript tooling
              export BIOME_BINARY="${pkgs.lib.getExe pkgsUnstable.biome}"
            '';
          };

        };
      }
    );

  nixConfig.bash-prompt-suffix = ''\[\e[1;35m\]nix# \[\e[0m\]'';
}
