import { registerService } from "#/shared/lib/composer";

import { api } from "./model";
import { Component } from "./ui";
import { Component as OrderSearchList } from "./ui/list";

export const orderSearchService = registerService({
  importMetaUrl: "/src/services/order/order-search/index.ts",
  api: {
    ...api,
    containers: {
      OrderSearchModal: {
        Component,
      },
      OrderSearchListModal: {
        Component: OrderSearchList,
      },
    },
  },
});
