import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const serverScript = fileURLToPath(new URL("./index.js", import.meta.url));
const viteScript = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
const children = [];
let shuttingDown = false;

function stop(exitCode) {
  if (shuttingDown) return;
  shuttingDown = true;
  process.exitCode = exitCode;
  for (const child of children) {
    if (!child.killed) child.kill();
  }
}

function launch(name, script, args = []) {
  const child = spawn(process.execPath, [script, ...args], { stdio: "inherit" });
  children.push(child);
  child.once("error", () => {
    console.error(`Could not start the ${name} process.`);
    stop(1);
  });
  child.once("exit", (code) => {
    if (!shuttingDown) {
      console.error(`The ${name} process exited unexpectedly.`);
      stop(code || 1);
    }
  });
}

process.once("SIGINT", () => stop(0));
process.once("SIGTERM", () => stop(0));

launch("test case server", serverScript);
launch("Vite development server", viteScript, ["--host", "127.0.0.1"]);
