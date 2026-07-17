import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import config from "./config.schema.json" with { type: "json" };
import { jsonSchemaToType } from "@ark/json-schema";
import { type, type JsonSchema } from "arktype";
import { parse } from "yaml";
import type { ConfigSchema } from "./schema";

const configType = jsonSchemaToType(config as JsonSchema) as type<ConfigSchema>;
type Config = typeof configType.infer;

const configPath = join(dirname(fileURLToPath(import.meta.url)), "config.yaml");
const configObject = parse(await readFile(configPath, "utf8"));

const out = configType(configObject);

if (out instanceof type.errors) {
  console.error("> Failed to validate config");
  console.error("> ", out.summary);

  process.exit(1);
}

console.log("> Config is valid");
