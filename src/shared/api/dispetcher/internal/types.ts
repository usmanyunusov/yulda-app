import { HttpStatusCode } from "axios";

export type SecondParameter<T extends (...args: any) => any> = Parameters<T>[1];

export interface IOrder {
  type: "driver" | "passenger";
  car_id: number;
  price: number;
  seat_count: number;
  start_at: string;
  shape: string;
  points: {
    title: string;
    point: [number, number];
  }[];
}

export interface ICity {
  title: string;
  address: string;
  pin: [number, number];
}

export interface IOrderItem {
  id: string;
  type: "driver" | "passenger";
  route_id: string;
  price: number;
  seat_count: number;
  author: {
    id: string;
    first_name: string;
    email: string;
  };
  points: {
    _id: string;
    title: string;
    point: {
      type: "TRIP_ARRIVAL" | "TRIP_DEPARTURE" | "PICKUP";
      title: string;
      point: {
        type: "Point";
        coordinates: number[];
      };
    }[];
  }[];
}

export interface IOrderById {
  code: number;
  item: IOrderItem;
}

export interface IOrderList {
  code: number;
  count: number;
  list: IOrderItem[];
}

export interface ICarBrand {
  id: string;
  name: string;
  cyrillicName: string;
  popular: boolean;
  country: string;
}

export interface ICarModel {
  id: string;
  name: string;
  cyrillicName: string;
  class: string;
  yearFrom: number;
  yearTo: number | null;
  brandId: string;
}

export interface ICarColor {
  id: string;
  name: string;
  code: string;
}

export interface ICarType {
  id: string;
  name: string;
  code: string;
}

export interface ICar {
  brand: string;
  brand_id: string;
  car_number?: string;
  color: string;
  color_id: string;
  model: string;
  model_id: string;
  type: string;
  type_id: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  car_info: string | null;
  car_number: string | null;
  is_driver: boolean;
}

export interface ICarBrandsOutputSchema {
  code: number;
  count: number;
  list: ICarBrand[];
}

export interface ICarModelsOutputSchema {
  code: number;
  count: number;
  list: ICarModel[];
}

export interface ICarColorsOutputSchema {
  code: number;
  count: number;
  list: ICarColor[];
}

export interface ICarTypesOutputSchema {
  code: number;
  count: number;
  list: ICarType[];
}

export interface ICarOutputSchema {
  code: HttpStatusCode.Created;
  item: ICar;
}

export interface IUserOutputSchema {
  code: number;
  item: IUser;
}
