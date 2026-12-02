import path from "node:path";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
if (existsSync(path.join(root, ".env")))
  process.loadEnvFile(path.join(root, ".env"));
const frontend = path.join(root, "artifacts/sunidhi-investments");
const require = createRequire(path.join(frontend, "package.json"));
let vite;
try {
  vite = path.join(
    path.dirname(require.resolve("vite/package.json")),
    "bin/vite.js",
  );
} catch {
  console.error("Dependencies are missing. Run: corepack pnpm install");
  process.exit(1);
}
const child = spawn(process.execPath, [vite, "--host", "127.0.0.1"], {
  cwd: frontend,
  stdio: "inherit",
  env: process.env,
});
process.on("SIGINT", () => child.kill("SIGINT"));
process.on("SIGTERM", () => child.kill("SIGTERM"));
child.on("exit", (code) => process.exit(code ?? 0));
