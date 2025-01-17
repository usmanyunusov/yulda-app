import { requestService } from "#/shared/services/request";
import { dispetcherApi } from "#/shared/api";

export const orderItemFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (input: { id: string }, options) => {
    try {
      return await dispetcherApi.getOrderById(input, {
        headers: options.headers,
      });
    } catch (error) {
      return Promise.reject(error);
    }
  },
});
