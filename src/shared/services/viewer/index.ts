import { registerService } from "#/shared/lib/composer";

import model from "./model";

export const viewerService = registerService({
  importMetaUrl: import.meta.url,
  lifecycle: {
    start: model.inputs.viewerServiceStarted,
    stop: model.inputs.viewerServiceStopped,
  },
  api: {
    outputs: {
      ...model.outputs,
    },
  },
});
