import { registerService } from "#/shared/lib/composer";

import { fetcherModel } from "./model";

export const fetcherService = registerService({
  importMetaUrl: '/src/shared/services/fetcher/index.ts',
  lifecycle: {
    start: fetcherModel.inputs.start,
    stop: fetcherModel.inputs.stop,
  },
  api: {
    inputs: {
      ...fetcherModel.inputs,
    },
    outputs: {
      ...fetcherModel.outputs,
    },
  },
});
