import { glob, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, type JSONSchema } from "json-schema-to-typescript-lite";

const options = { additionalProperties: false } as const;
const sourceDir = dirname(fileURLToPath(import.meta.url));
const configsDir = join(sourceDir, "configs");

const schemaPaths: string[] = [];
for await (const schemaPath of glob("*.schema.json", { cwd: configsDir })) {
  schemaPaths.push(schemaPath);
}

schemaPaths.sort();

const schemas = await Promise.all(
  schemaPaths.map(async (schemaPath) => {
    const schema = JSON.parse(
      await readFile(join(configsDir, schemaPath), "utf8"),
    ) as JSONSchema;
    const version = basename(schemaPath, ".schema.json");
    const typeName = `ConfigSchema${version
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
      .map((part) => part[0]!.toUpperCase() + part.slice(1))
      .join("")}`;

    return {
      version,
      typeName,
      declaration: await compile(schema, typeName, options),
    };
  }),
);

const configSchemas = [
  "export interface ConfigSchemas {",
  ...schemas.map(({ version, typeName }) => `  "${version}": ${typeName}`),
  "}",
  "",
].join("\n");

const outPath = join(sourceDir, "schema.d.ts");
await writeFile(
  outPath,
  schemas.map(({ declaration }) => declaration).join("") + configSchemas,
);
console.log(`Wrote ${outPath}`);
