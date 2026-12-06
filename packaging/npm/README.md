# axiom-dev

Axiom provides a local engineering workflow for Codex and Claude Code. It uses your project's existing build and test commands.

```sh
npm install -g axiom-dev
axiom --version
```

The npm package includes prebuilt binaries for macOS and glibc-based Linux on x64 and ARM64. The npm launcher requires Node.js 22 or newer. Building Axiom from its Rust source is optional.

Inside a Git project with an initial commit, run:

```sh
axiom init && axiom install both
```

Start a fresh agent session in the project and invoke `$axiom` in Codex or `/axiom` in Claude Code.

[Project README](https://github.com/shashwatraajsingh/Axiom#readme)
