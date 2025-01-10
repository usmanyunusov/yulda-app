import { getCitiesFx } from "#/shared/services/api";
import { concurrency, createQuery } from "@farfetched/core";

const query = createQuery({ effect: getCitiesFx });

concurrency(query, {
  strategy: "TAKE_LATEST",
});

export const apiModel = {
  internals: {
    query,
  },
};
