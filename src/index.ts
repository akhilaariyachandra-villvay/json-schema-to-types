import config from "./config.schema.json" with { type: "json" };
import { jsonSchemaToType } from "@ark/json-schema";
import { type, type JsonSchema } from "arktype";
import type { ConfigSchema } from "./schema";

const configType = jsonSchemaToType(config as JsonSchema) as type<ConfigSchema>;
type Config = typeof configType.infer;

const configObject = {
  connections: {
    default: {
      host: "https://api.example.com",
      apiKey: "1234567890",
    },
    analytics: {
      host: "https://api.example.com",
      apiKey: "1234567890",
    },
    model: {
      host: "https://api.example.com",
      apiKey: "1234567890",
    },
  },
};

const out = configType(configObject);

if (out instanceof type.errors) {
  console.error("> Failed to validate config");
  console.error("> ", out.summary);

  process.exit(1);
}

console.log("> Config is valid");
