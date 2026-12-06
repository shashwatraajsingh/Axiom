#!/usr/bin/env node
"use strict";

const { spawnSync } = require("node:child_process");
const { join } = require("node:path");

const platform = `${process.platform}-${process.arch}`;
const supported = new Set(["darwin-arm64", "darwin-x64", "linux-arm64", "linux-x64"]);

if (!supported.has(platform)) {
  console.error(`Axiom has no npm binary for ${platform}.`);
  process.exitCode = 1;
} else {
  const executable = join(__dirname, "bin", platform, "axiom");
  const result = spawnSync(executable, process.argv.slice(2), { stdio: "inherit" });
  if (result.error) {
    console.error(`Could not start the bundled Axiom binary for ${platform}: ${result.error.message}`);
    process.exitCode = 1;
  } else if (result.signal) {
    process.kill(process.pid, result.signal);
  } else {
    process.exitCode = result.status;
  }
}
