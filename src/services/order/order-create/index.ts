import { registerService } from "#/shared/lib/composer";
import { apiModel } from "./model";
import { Component } from "./ui";

export const orderCreateService = registerService({
  importMetaUrl: "/src/services/order/order-create/index.ts",
  api: {
    ...apiModel,
    containers: {
      OrderCreateModal: {
        Component: Component,
      },
    },
  },
});
