import { registerService } from "#/shared/lib/composer";

import { Component } from "./ui";

export const myCarService = registerService({
  importMetaUrl: "/src/services/user/my-car/index.ts",
  api: {
    containers: {
      MyCarModal: {
        Component,
      },
    },
  },
});
