import axios from "axios";

import { requestService } from "#/shared/services/request";

export type City = {
  title: string;
  address: string;
  pin: [number, number];
};

export const getCitiesFx = requestService.inputs.createRequestEffect({
  source: {
    headers: requestService.inputs.withJwt,
  },
  barriers: [requestService.inputs.authBarrier],
  handler: async (input: { query: string }, options) => {
    try {
      const { data } = await axios.get<City[]>(
        `https://dispetcher.yulda.localhost/api/cities?q=${input.query}`,
        {
          headers: options?.headers,
        }
      );

      return data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
});
