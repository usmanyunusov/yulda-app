import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { STALE } from "#/state/queries";

export type City = {
  title: string;
  address: string;
  pin: [number, number];
};

export const RQKEY_ROOT = "cities";
export const RQKEY = (uri: string) => [RQKEY_ROOT, uri];

export function useCitiesQuery(query: string) {
  return useQuery<City[], Error>({
    staleTime: STALE.MINUTES.ONE,
    queryKey: RQKEY(query || ""),
    async queryFn() {
      if (!query) {
        throw new Error("URI not provided");
      }

      if (query.length <= 1) {
        return null;
      }

      const { data } = await axios.get(
        `https://dispetcher.yulda.localhost/api/cities?q=${query}`
      );

      return data;
    },
    enabled: !!query,
  });
}

export function useDirectionsQuery(start: string, end: string) {
  return useQuery<City[], Error>({
    staleTime: STALE.MINUTES.ONE,
    queryKey: ["directions", start + end],
    async queryFn() {
      if (!start || !end) {
        throw new Error("URI not provided");
      }

      const { data } = await axios.get(
        `http://localhost:8082/api/directions?start=${start}&end=${end}`
      );

      return data;
    },
    enabled: !!start && !!end,
  });
}
