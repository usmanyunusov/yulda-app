import { concurrency, createQuery } from "@farfetched/core";

import { getCitiesFx } from "#/shared/services/api";

const query = createQuery({ effect: getCitiesFx });

concurrency(query, {
  strategy: "TAKE_LATEST",
});

export const apiModel = {
  internals: {
    query,
  },
};
