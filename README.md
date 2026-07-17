# JSON Schema to types POC

This POC is explore how types can be generated from a JSON schema file.

Here we're using [ArkType](https://arktype.io/)'s [JSON Schema to Type](https://arktype.io/docs/integrations#json-schema-to-type) integration to generate a validator. But since the `jsonSchemaToType` returns an `unknown` type we use `json-schema-to-typescript-lite` to generate the types into the **schema.d.ts** file. The declaration file should not be used directly as it doesn't give runtime validation so we should always use the validator used from `jsonSchemaToType`.
