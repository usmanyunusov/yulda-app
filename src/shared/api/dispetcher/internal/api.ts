import { requestFx } from "../instance";
import type { IOrder, SecondParameter, ICity, IOrderList } from "./types";

export const getUser = (options?: SecondParameter<typeof requestFx>) => {
  return requestFx<void>({ url: `/api/v1/user/`, method: "GET" }, options);
};

export const createOrder = (
  data: IOrder,
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<void>(
    { url: `/api/v1/order/`, method: "POST", data },
    options
  );
};

export const getCities = (
  params: {
    query: string;
  },
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<ICity[]>(
    { url: `/api/v1/cities?q=${params.query}`, method: "GET" },
    options
  );
};

export const getOrders = (
  params: {
    query: string;
  },
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<IOrderList>(
    { url: `/api/v1/orders?q=${params.query}`, method: "GET" },
    options
  );
};
