import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

// Reuse the invoking pnpm executable, including project-local installations.
const local = path.resolve(
  import.meta.dirname,
  "../.tools/pnpm/node_modules/pnpm/bin/pnpm.cjs",
);
const executable = process.env.npm_execpath?.includes("pnpm")
  ? process.env.npm_execpath
  : existsSync(local)
    ? local
    : undefined;
if (!executable) {
  console.error("Run this command through pnpm: corepack pnpm <command>");
  process.exit(1);
}
const child = spawn(process.execPath, [executable, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: process.env,
});
child.on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});
child.on("exit", (code) => process.exit(code ?? 1));
