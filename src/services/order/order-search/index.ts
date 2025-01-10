import { registerService } from "#/shared/lib/composer";

import { api } from "./model";
import { Component } from "./ui";

export const orderSearchService = registerService({
  importMetaUrl: "/src/services/order/order-search/index.ts",
  api: {
    ...api,
    containers: {
      OrderSearchModal: {
        Component,
      },
    },
  },
});
