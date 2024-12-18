import maplibregl, { Map } from "maplibre-gl";
import { StyleProp, View, ViewStyle } from "react-native";

import { MapContext } from "../context";
import { useEffect, useRef } from "react";

type MapViewProps = React.PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  api?: (props: Map | null) => void;
}>;

export function MapView(props: MapViewProps) {
  const map = useRef<Map | null>(null);

  useEffect(() => {
    map.current = new maplibregl.Map({
      container: "map",
      style: "/map/styles.json",
      attributionControl: false,
      center: [55.947499, 54.726141],
      zoom: 14.9,
    });

    if (props.api) {
      props.api(map.current);
    }
  }, []);

  return (
    <View id="map" style={props.style}>
      <MapContext.Provider value={{ map: map.current }}>
        {props.children}
      </MapContext.Provider>
    </View>
  );
}
