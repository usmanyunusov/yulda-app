import { requestFx } from "../instance";
import type {
  IOrder,
  SecondParameter,
  ICity,
  IOrderList,
  IOrderById,
  ICarBrandsOutputSchema,
  ICarModelsOutputSchema,
  ICarColorsOutputSchema,
  ICarTypesOutputSchema,
  ICarOutputSchema,
  ICar,
  IUserOutputSchema,
} from "./types";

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

export const getOrderById = (
  params: {
    id: string;
  },
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<IOrderById>(
    { url: `/api/v1/orders/${params.id}`, method: "GET" },
    options
  );
};

export const getCarBrands = (options?: SecondParameter<typeof requestFx>) => {
  return requestFx<ICarBrandsOutputSchema>(
    { url: `/api/v1/cars/brands`, method: "GET" },
    options
  );
};

export const getCarModels = (
  params: { id: string },
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<ICarModelsOutputSchema>(
    { url: `/api/v1/cars/models/${params.id}`, method: "GET" },
    options
  );
};

export const getCarColors = (options?: SecondParameter<typeof requestFx>) => {
  return requestFx<ICarColorsOutputSchema>(
    { url: `/api/v1/cars/colors`, method: "GET" },
    options
  );
};

export const getCarTypes = (options?: SecondParameter<typeof requestFx>) => {
  return requestFx<ICarTypesOutputSchema>(
    { url: `/api/v1/cars/types`, method: "GET" },
    options
  );
};

export const getUserIsDriver = (
  options?: SecondParameter<typeof requestFx>
) => {
  return requestFx<IUserOutputSchema>(
    { url: `/api/v1/user-info/dirver`, method: "GET" },
    options
  );
};
