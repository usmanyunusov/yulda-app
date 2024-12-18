import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { Point } from "geojson";
import { STALE } from ".";

const RQKEY_ROOT = "orders";
export const RQKEY = () => [RQKEY_ROOT];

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

export interface IOrderItem {
  _id: string;
  type: "driver" | "passenger";
  route_id: string;
  points: {
    _id: string;
    title: string;
    point: {
      type: "TRIP_ARRIVAL" | "TRIP_DEPARTURE" | "PICKUP";
      title: string;
      point: Point;
    }[];
  }[];
}

export interface IOrderList {
  list: IOrderItem[];
}

export function useOrderCreateMutation() {
  const queryClient = useQueryClient();

  return useMutation<any, Error, IOrder>({
    mutationFn: async (order) => {
      const { data } = await axios.post(`https://dispetcher.yulda.localhost/order`, order);

      console.log(data);
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: RQKEY(),
      });
    },
  });
}

export function useOrdersQuery({ query }: { query: number[][] }) {
  return useQuery<IOrderList, Error>({
    staleTime: STALE.MINUTES.ONE,
    queryKey: ["orders", query],
    async queryFn() {
      if (!query) {
        throw new Error("URI not provided");
      }

      const { data } = await axios.get(
        `https://dispetcher.yulda.localhost/orders?q=${query
          .map((i) => i.join(","))
          .join(";")}`
      );

      return data;
    },
    enabled: !!query,
  });
}
