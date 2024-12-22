import { getCitiesFx } from "#/shared/services/api";
import { createQuery } from "@farfetched/core";

const query = createQuery({
  effect: getCitiesFx,
});

export const apiModel = {
  internals: {
    query,
  },
};
