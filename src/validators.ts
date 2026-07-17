import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { jsonSchemaToType } from "@ark/json-schema";
import { type, type ArkErrors, type JsonSchema } from "arktype";
import type { ConfigSchemas } from "./schema";

export type Versions = keyof ConfigSchemas;

export type Config<T extends Versions> = ConfigSchemas[T];

const configsDir = join(dirname(fileURLToPath(import.meta.url)), "configs");

const validators = Object.fromEntries(
  readdirSync(configsDir)
    .filter((file) => file.endsWith(".schema.json"))
    .sort()
    .map((file) => {
      const version = file.replace(/\.schema\.json$/, "");
      const schema = JSON.parse(
        readFileSync(join(configsDir, file), "utf8"),
      ) as JsonSchema;
      const validator = jsonSchemaToType(schema);

      return [version, validator];
    }),
) as { [K in Versions]: type<ConfigSchemas[K]> };

export const validateConfig = <T extends Versions>(
  config: unknown,
  version: T,
): Config<T> | ArkErrors => {
  const result = validators[version](config);

  if (result instanceof type.errors) {
    return result;
  }

  return result as Config<T>;
};
