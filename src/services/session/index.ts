import { registerService } from "#/shared/lib/composer";

export const sessionService = registerService({
  importMetaUrl: "/src/services/session/model/index.ts",
  api: {},
});
