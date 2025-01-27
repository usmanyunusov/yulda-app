import { registerService } from "#/shared/lib/composer";
import { apiModel } from "./model";

import { Component } from "./ui";

export const carsService = registerService({
  importMetaUrl: "/src/services/cars/index.ts",
  api: {
    ...apiModel,
    containers: {
      CarsModal: {
        Component,
      },
    },
  },
});
