import { type } from "arktype";

export const configV1 = type({
  version: "1",
  connections: {
    default: {
      host: type("string").describe("The host of the default connection"),
      apiKey: type("string").describe("The API key of the default connection"),
    },
    analytics: {
      host: type("string").describe("The host of the default connection"),
      apiKey: type("string").describe("The API key of the default connection"),
    },
    model: {
      host: type("string").describe("The host of the default connection"),
      apiKey: type("string").describe("The API key of the default connection"),
    },
  },
});

export const configV2 = configV1.merge({
  version: "2",
  analytics: {
    enabled: "boolean",
  },
});

export type ConfigSchemas = {
  1: typeof configV1.infer;
  2: typeof configV2.infer;
};
