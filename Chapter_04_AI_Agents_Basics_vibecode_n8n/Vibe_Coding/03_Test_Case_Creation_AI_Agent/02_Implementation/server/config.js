import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function normalizeKey(label) {
  return label
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function cleanValue(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function parseEnvironment(text) {
  const config = {};

  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const match = trimmed.match(/^(?:export\s+)?([^:=]+?)\s*[:=]\s*(.*?)\s*$/);
    if (!match) continue;

    const key = normalizeKey(match[1]);
    if (key) config[key] = cleanValue(match[2]);
  }

  return config;
}

export async function loadConfig() {
  let fileConfig = {};

  if (process.env.VERCEL !== "1") {
    const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
    try {
      fileConfig = parseEnvironment(await readFile(resolve(projectRoot, ".env"), "utf8"));
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
  }

  return { ...fileConfig, ...process.env };
}
