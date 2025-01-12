import { registerService } from "#/shared/lib/composer";

import { Component } from "./ui";

export const orderDetailsService = registerService({
  importMetaUrl: "/src/services/order/order-details/index.ts",
  api: {
    containers: {
      OrderDetailsModal: {
        Component,
      },
    },
  },
});
