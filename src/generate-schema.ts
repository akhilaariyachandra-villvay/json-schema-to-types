import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { configV1, configV2 } from "./schema";

const schemas = {
  v1: configV1,
  v2: configV2,
} as const;

const schemaDir = join(dirname(fileURLToPath(import.meta.url)), "..", "schema");

await mkdir(schemaDir, { recursive: true });

await Promise.all(
  Object.entries(schemas).map(async ([name, config]) => {
    const schema = config.toJsonSchema();

    await writeFile(
      join(schemaDir, `${name}.schema.json`),
      `${JSON.stringify(schema, null, 2)}\n`,
    );
  }),
);
