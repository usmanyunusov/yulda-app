import { requestService } from "#/shared/services/request";
import { dispetcherApi } from "#/shared/api";

export const createOrderFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (input: dispetcherApi.IOrder, options) => {
    try {
      await dispetcherApi.createOrder(input, {
        headers: options.headers,
      });
    } catch (error) {
      return Promise.reject(error);
    }
  },
});
