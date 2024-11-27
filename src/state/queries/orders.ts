import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

import { STALE } from "#/state/queries";

const RQKEY_ROOT = "orders";
export const RQKEY = () => [RQKEY_ROOT];

export interface IOrder {
  type: "driver" | "passenger";
  car_id: number;
  price: number;
  count: number;
  start_at: string;
  shape: string;
  points: {
    title: string;
    point: [number, number];
  }[];
}

export function useOrderCreateMutation() {
  const queryClient = useQueryClient();

  return useMutation<any, Error, IOrder>({
    mutationFn: async (order) => {
      const { data } = await axios.post(`http://localhost:8082/order`, order);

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
  return useQuery<any[], Error>({
    // staleTime: STALE.MINUTES.ONE,
    queryKey: ["orders", query],
    async queryFn() {
      if (!query) {
        throw new Error("URI not provided");
      }

      const { data } = await axios.get(
        `http://localhost:8082/orders?q=${query
          .map((i) => i.join(","))
          .join(";")}`
      );

      return data;
    },
    enabled: !!query,
  });
}
