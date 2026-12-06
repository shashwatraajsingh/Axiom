# Releasing axiom-dev

Keep the version in `Cargo.toml` and `packaging/npm/package.json` in sync. The package name is `axiom-dev` and its executable is `axiom`.

1. Check that the registry name is available using `npm view axiom-dev`. A registry 404 can indicate the name is unused. Confirm that the account can publish it before announcing installation.
2. Run **Package Axiom for npm** with its publish input unchecked. GitHub Actions tests and builds all four targets, smoke-tests the launcher on each runner, and installs the finished tarball offline. Download the `npm-package` artifact after the workflow passes.
3. For the first release, publish the verified tarball from an npm account authorized to create the package with `npm publish ./axiom-dev-0.1.0.tgz --access public`. Use the tarball produced by CI, which contains the binaries.
4. For later releases, configure GitHub Actions as a trusted publisher for `shashwatraajsingh/Axiom` using workflow file `npm-release.yml`. Create a Git tag matching the package version, such as `v0.1.1`. Dispatch the workflow against that tag with its publish input checked.
5. Install the published version in a clean environment and run `axiom --version`. Update the main README to put the verified npm command first.

[Workflow](../../.github/workflows/npm-release.yml) · [npm trusted publishers](https://docs.npmjs.com/trusted-publishers/)
