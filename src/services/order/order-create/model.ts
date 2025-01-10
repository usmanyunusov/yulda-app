import { createMutation } from "@farfetched/core";
import { createEvent, EffectParams, sample } from "effector";
import { createForm } from "effector-forms";
import { createOrderFx } from "./api";

const createOrderMutation = createMutation({
  effect: createOrderFx,
});

const createOrder = createEvent<EffectParams<typeof createOrderFx>>();
const orderForm = createForm<{
  type: "driver" | "passenger";
  car_id: number;
  price: number;
  seat_count: number;
  start_at: string;
  departure_address: string;
  destination_address: string;
  departure_point: {
    lat: number | null;
    lng: number | null;
  };
  destination_point: {
    lat: number | null;
    lng: number | null;
  };
}>({
  fields: {
    type: {
      init: "driver",
    },
    car_id: {
      init: 1,
    },
    price: {
      init: 800,
    },
    seat_count: {
      init: 1,
    },
    start_at: {
      init: "",
    },
    departure_address: {
      init: "",
    },
    destination_address: {
      init: "",
    },
    departure_point: {
      init: { lat: null, lng: null },
    },
    destination_point: {
      init: { lat: null, lng: null },
    },
  },
  validateOn: ["submit"],
});

sample({
  clock: createOrder,
  target: createOrderMutation.start,
});

export const apiModel = {
  inputs: {
    createOrder,
  },
  internals: {
    orderForm,
  },
};
