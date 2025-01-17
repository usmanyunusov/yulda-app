import { createQuery } from "@farfetched/core";
import { orderItemFx } from "./api";
import { createEvent, sample } from "effector";

const orderItemQuery = createQuery({
  effect: orderItemFx,
});

const start = createEvent<{ id: string }>();

sample({
  clock: start,
  target: orderItemQuery.start,
});

export const apiModel = {
  inputs: {
    start,
  },
  outputs: {
    $orders: orderItemQuery.$data,
  },
};
