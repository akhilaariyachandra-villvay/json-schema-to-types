import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type } from "arktype";
import { parse } from "yaml";
import { resolveVersion, validateConfig } from "./validators";

const configPath = join(dirname(fileURLToPath(import.meta.url)), "config.yaml");
const configObject = parse(await readFile(configPath, "utf8"));

let version;

try {
  version = resolveVersion(configObject);
} catch (error) {
  console.error(
    `> ${error instanceof Error ? error.message : "Invalid config version"}`,
  );
  process.exit(1);
}

const out = validateConfig(configObject, version);

if (out instanceof type.errors) {
  console.error("> Failed to validate config");
  console.error("> ", out.summary);

  process.exit(1);
}

console.log("> Config is valid");
