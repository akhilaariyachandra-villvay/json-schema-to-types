import { type, type ArkErrors } from "arktype";
import { configV1, configV2, type ConfigSchemas } from "./schema";

const schemas = {
  1: configV1,
  2: configV2,
} as const;

export type Versions = keyof typeof schemas;

export type Config<T extends Versions> = ConfigSchemas[T];

const supportedVersions = Object.keys(schemas).join(", ");

export const resolveVersion = (config: unknown): Versions => {
  if (typeof config !== "object" || config === null || !("version" in config)) {
    throw new Error("Config version is not defined");
  }

  const { version } = config;

  if (version === 1 || version === 2) {
    return version;
  }

  throw new Error(
    `Unsupported config version: ${JSON.stringify(version)}. Supported versions: ${supportedVersions}`,
  );
};

export const validateConfig = <T extends Versions>(
  config: unknown,
  version: T,
): Config<T> | ArkErrors => {
  const result = schemas[version](config);

  if (result instanceof type.errors) {
    return result;
  }

  return result as Config<T>;
};
