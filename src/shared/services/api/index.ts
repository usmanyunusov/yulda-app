import { requestService } from "#/shared/services/request";
import { dispetcherApi } from "#/shared/api";

export const getCitiesFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (input: { query: string }, options) => {
    try {
      return await dispetcherApi.getCities(input, options);
    } catch (error) {
      return Promise.reject(error);
    }
  },
});
