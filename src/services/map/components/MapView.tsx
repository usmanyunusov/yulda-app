import maplibregl, { Map } from "maplibre-gl";
import { StyleProp, View, ViewStyle } from "react-native";

import { MapContext } from "../context";
import { useEffect, useRef } from "react";

type MapViewProps = React.PropsWithChildren<{ style?: StyleProp<ViewStyle> }>;

export function MapView(props: MapViewProps) {
  const map = useRef<Map | null>(null);

  useEffect(() => {
    map.current = new maplibregl.Map({
      container: "map",
      style: "/assets/map/styles.json",
    });
  }, []);

  return (
    <View id="map" style={props.style}>
      <MapContext.Provider value={{ map: map.current }}>
        {props.children}
      </MapContext.Provider>
    </View>
  );
}
