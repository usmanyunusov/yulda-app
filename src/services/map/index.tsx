import "maplibre-gl/dist/maplibre-gl.css";

import { Fragment, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Map } from "maplibre-gl";
import { featureCollection, lineString } from "@turf/helpers";
import { bbox } from "@turf/bbox";
import axios from "axios";

import { useRoute } from "#/services/search-order";
import { coordinatesDecode } from "#/shared/lib/decoder";
import { MapView } from "./components/MapView";
import { Camera, CameraRef } from "./components/Camera";
import { MarkerView } from "./components/MarkerView";
import { Source } from "./components/Source";
import { LineLayer } from "./components/LineLayer";

export function MapContainer() {
  const camera = useRef<CameraRef | null>(null);
  const map = useRef<Map | null>(null);

  const {
    setDeparture,
    departure,
    destinations,
    places,
    collections,
    setCollections,
  } = useRoute();

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const pin: [number, number] = [55.947499, 54.726141];

        const { data } = await axios.get(
          `http://localhost:8082/api/intsearch?q=${pin[1].toFixed(
            6
          )},${pin[0].toFixed(6)}`
        );

        setDeparture({ ...data, pin });
      });
    }
  }, [setDeparture]);

  useEffect(() => {
    if (camera.current && departure && destinations.length === 0) {
      camera.current.setCamera({
        centerCoordinate: departure.pin,
        zoomLevel: 14.9,
        animationMode: "flyTo",
      });
    }
  }, [departure, destinations]);

  useEffect(() => {
    if (places.length > 0) {
      setCollections(null);

      if (places.slice(1).length > 0) {
        const points = places.map((p) => p.pin.join(",")).join(";");

        axios
          .get(`http://localhost:8082/api/directions?q=${points}`)
          .then(({ data }) => {
            if (data?.trips && data?.trips.length > 0) {
              const lines = [...data.trips].map((route: any, index: any) => {
                const coordinates = route.trip.legs.reduce(
                  (coordinates: any, leg: any) => {
                    return [...coordinates, ...coordinatesDecode(leg.shape)];
                  },
                  []
                );

                return lineString(coordinates, {
                  routeId: "route_" + index,
                  color: "#0000FF",
                });
              });

              const collections = featureCollection(lines);
              setCollections(collections);

              const viewbox = bbox(collections) as [
                number,
                number,
                number,
                number
              ];

              camera.current?.fitBounds(
                viewbox.slice(0, 2) as [number, number],
                viewbox.slice(2) as [number, number],
                50,
                500
              );
            }
          });
      }
    }
  }, [places]);

  return (
    <MapView
      style={styles.root}
      api={(currentMap) => {
        map.current = currentMap;
      }}
    >
      <Camera
        api={(api) => {
          camera.current = api;
        }}
        defaultSettings={{
          center: [55.947499, 54.726141],
          zoom: 14.9,
        }}
      />

      {places.map((p, index, arr) => (
        <MarkerView key={p.address} coordinate={p.pin}>
          <View
            style={[
              styles.markerRoot,
              index === 0 && { backgroundColor: "#fc5230" },
            ]}
          >
            {index !== 0 && index !== arr.length - 1 ? (
              index
            ) : (
              <View style={styles.markerPoint} />
            )}
          </View>
        </MarkerView>
      ))}

      {collections && (
        <Source
          id="line-source"
          source={{ type: "geojson", data: collections }}
        >
          {collections.features.map((_: any, index: number, arr: any[]) => (
            <Fragment key={index}>
              <LineLayer
                id={`line-layer1-${index}`}
                type="line"
                source="line-source"
                filter={["==", ["get", "routeId"], "route_" + index]}
                layout={{
                  "line-join": "round",
                  "line-cap": "round",
                }}
                paint={{
                  "line-color": index !== arr.length - 1 ? "#444" : "#b8c1cc",
                  "line-width": index !== arr.length - 1 ? 4 : 10,
                }}
              />
              <LineLayer
                id={`line-layer2-${index}`}
                type="line"
                source="line-source"
                filter={["==", ["get", "routeId"], "route_" + index]}
                layout={{
                  "line-join": "round",
                  "line-cap": "round",
                }}
                paint={{
                  "line-color": index !== arr.length - 1 ? "#444" : "#fff",
                  "line-width": index !== arr.length - 1 ? 4 : 8,
                }}
              />

              <LineLayer
                id={`line-layer3-${index}`}
                type="line"
                source="line-source"
                filter={["==", ["get", "routeId"], "route_" + index]}
                layout={{
                  "line-join": "round",
                  "line-cap": "round",
                }}
                paint={{
                  "line-color": index === arr.length - 1 ? "#13c371" : "#999",
                  "line-width": index === arr.length - 1 ? 4 : 2,
                }}
              />
            </Fragment>
          ))}
        </Source>
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
  },

  markerRoot: {
    backgroundColor: "#5c5a57",
    borderRadius: 14,
    width: 14,
    height: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },

  markerPoint: {
    backgroundColor: "#fff",
    borderRadius: 8,
    width: 8,
    height: 8,
    display: "flex",
    margin: "auto",
  },
});
