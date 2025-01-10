import { registerService } from "#/shared/lib/composer";

import { Component } from "./ui";

export const menuService = registerService({
  importMetaUrl: "/src/services/menu/index.ts",
  api: {
    containers: {
      MenuModal: {
        Component,
      },
    },
  },
});
