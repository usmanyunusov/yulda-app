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

export interface IOrderList {
  code: number;
  count: number;
  list: IOrderItem[];
}
