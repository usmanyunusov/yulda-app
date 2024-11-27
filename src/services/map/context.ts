import React from "react";
import { Map } from "maplibre-gl";

export const MapContext = React.createContext<{
  map?: Map | null;
}>({});

export function useMap() {
  const ctx = React.useContext(MapContext);
  if (!ctx) {
    throw new Error("useFromState must be used within a SearchFormProvider");
  }

  return {
    map: ctx.map,
  };
}
