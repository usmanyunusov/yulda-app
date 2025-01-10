import { registerService } from "#/shared/lib/composer";

import { apiModel } from "./model";

export * from "./const";

export const authService = registerService({
  importMetaUrl: "/src/shared/services/auth/index.ts",
  lifecycle: {
    start: apiModel.inputs.start,
  },
  api: {
    inputs: apiModel.inputs,
    outputs: apiModel.outputs,
  },
});
