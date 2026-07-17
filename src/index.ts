import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type } from "arktype";
import { parse } from "yaml";
import { validateConfig } from "./validators";

const configPath = join(dirname(fileURLToPath(import.meta.url)), "config.yaml");
const configObject = parse(await readFile(configPath, "utf8"));

const out = validateConfig(configObject, "v1");

if (out instanceof type.errors) {
  console.error("> Failed to validate config");
  console.error("> ", out.summary);

  process.exit(1);
}

console.log("> Config is valid");
