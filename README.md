# JSON Schema to types POC

This POC is explore how types can be generated from a JSON schema file.

Here we're using [ArkType](https://arktype.io/)'s [Type to JSON Schema](https://arktype.io/docs/type-api#tojsonschema) to generate the JSON schema files. The types in [schema.ts](/src/schema.ts) are the sources of truth as the types, JSON Schema files and validators are all based of them.

## Generate JSON Schema files

```shell
pnpm generate-schema
```
