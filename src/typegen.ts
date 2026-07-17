import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, type JSONSchema } from "json-schema-to-typescript-lite";
import config from "./config.schema.json" with { type: "json" };

const schemaDts = await compile(config as JSONSchema, "ConfigSchema", {
  additionalProperties: false,
});
const outPath = join(dirname(fileURLToPath(import.meta.url)), "schema.d.ts");

await writeFile(outPath, schemaDts);
console.log(`Wrote ${outPath}`);
