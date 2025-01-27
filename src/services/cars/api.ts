import { requestService } from "#/shared/services/request";
import { dispetcherApi } from "#/shared/api";

export const carBrandsFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (_: void, options) => {
    try {
      return await dispetcherApi.getCarBrands({
        headers: options.headers,
      });
    } catch (error) {
      return Promise.reject(error);
    }
  },
});

export const carModelsFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async ({ id }: { id: string }, options) => {
    try {
      return await dispetcherApi.getCarModels(
        { id },
        { headers: options.headers }
      );
    } catch (error) {
      return Promise.reject(error);
    }
  },
});

export const carColorsFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (_: void, options) => {
    try {
      return await dispetcherApi.getCarColors({ headers: options.headers });
    } catch (error) {
      return Promise.reject(error);
    }
  },
});

export const carTypesFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (_: void, options) => {
    try {
      return await dispetcherApi.getCarTypes({ headers: options.headers });
    } catch (error) {
      return Promise.reject(error);
    }
  },
});
