import { createEvent } from "effector";

import { registerService } from "#/shared/lib/composer";

import { apiModel } from "./model";

export const requestService = registerService({
  importMetaUrl: "/src/shared/services/request/index.ts",
  lifecycle: {
    start: createEvent(),
  },
  api: apiModel,
});
