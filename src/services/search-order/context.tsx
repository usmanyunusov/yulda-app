import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { type City } from "#/state/queries/cities";

const Context = createContext<{
  departure: City | null;
  setDeparture: Dispatch<React.SetStateAction<City | null>>;
  destinations: City[];
  setDestinations: Dispatch<SetStateAction<City[]>>;
  startAt: string;
  setStartAt: Dispatch<SetStateAction<string>>;
  shape: string | null;
  setShape: Dispatch<SetStateAction<string | null>>;
  places: City[];
} | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [departure, setDeparture] = useState<City | null>(null);
  const [destinations, setDestinations] = useState<City[]>([]);
  const [startAt, setStartAt] = useState("");
  const [shape, setShape] = useState<string | null>(null);

  useEffect(() => {
    console.log(departure, destinations);
  }, [departure, destinations]);

  const value = useMemo(
    () => ({
      destinations,
      setDestinations,
      departure,
      setDeparture,
      startAt,
      setStartAt,
      shape,
      setShape,
      places: departure ? [departure, ...destinations] : [],
    }),
    [
      destinations,
      setDestinations,
      departure,
      setDeparture,
      startAt,
      setStartAt,
      shape,
      setShape,
    ]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useRoute() {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error("useRoute must be used within a SearchOrderProvider");
  }

  return ctx;
}
