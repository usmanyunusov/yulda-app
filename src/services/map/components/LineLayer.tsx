import { useEffect } from "react";
import { AddLayerObject } from "maplibre-gl";

import { useMap } from "../context";

export function LineLayer(props: AddLayerObject) {
  const { map } = useMap();

  useEffect(() => {
    if (!map) return;

    map.addLayer({ ...props, type: "line" } as AddLayerObject);
  }, [map]);

  return null;
}
