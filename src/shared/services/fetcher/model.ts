import type { AxiosInstance, AxiosRequestConfig } from "axios";
import axios from "axios";
import {
  attach,
  createEffect,
  createEvent,
  createStore,
  sample,
} from "effector";

import type { Nullable } from "#/shared/types";

const start = createEvent();
const stop = createEvent();

const $fetcher = createStore<Nullable<AxiosInstance>>(null).reset(stop);

const axiosFx = attach({
  source: $fetcher,
  effect: async (instance, params: AxiosRequestConfig) => {
    if (!instance) {
      console.warn("Create axios instance");
      instance = axios.create();
    }

    return instance.request(params);
  },
});

const requestFx = createEffect({
  handler: async (request: AxiosRequestConfig) => {
    const response = await axiosFx(request)
      .then(({ data }) => data)
      .catch((cause) => {
        throw cause;
      });

    return response;
  },
});

const createAxiosInstanceFx = createEffect(() => axios.create());

sample({
  clock: createAxiosInstanceFx.doneData,
  target: $fetcher,
});

sample({
  clock: start,
  target: createAxiosInstanceFx,
});

export const fetcherModel = {
  inputs: {
    start,
    stop,
    requestFx,
  },
  outputs: {
    $fetcher,
  },
};
