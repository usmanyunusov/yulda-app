import { createQuery } from "@farfetched/core";
import { orderListFx } from "./api";
import { createEvent, sample } from "effector";
import { debug } from "patronum";

const orderListQuery = createQuery({
  effect: orderListFx,
});

debug(orderListQuery.$data);

const start = createEvent<{ query: string }>();

sample({
  clock: start,
  target: orderListQuery.start,
});

export const apiModel = {
  inputs: {
    start,
  },
  outputs: {
    $orders: orderListQuery.$data,
  },
};
