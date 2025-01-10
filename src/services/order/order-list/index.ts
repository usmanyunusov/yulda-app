import { registerService } from "#/shared/lib/composer";

import { Component } from "./ui";

export const orderListService = registerService({
  importMetaUrl: "/src/services/order/order-list/index.ts",
  api: {
    containers: {
      OrderListModal: {
        Component,
      },
    },
  },
});
