import "mmr-gl/dist/mmr-gl.css";

// import mmrgl, { Marker, type Map as MMRGL } from "mapbox-gl";
import { useEffect, useMemo, useRef } from "react";
// import Mapbox, {
//   Camera,
//   MapView,
//   MarkerView,
//   ShapeSource,
//   LineLayer,
// } from "@rnmapbox/maps";
import mmrgl from "mmr-gl";
import Map, { Marker } from "mmr-gl-react";

import { StyleSheet, Text, View } from "react-native";
import axios from "axios";

import { useRoute } from "#/services/search-order";
import { coordinatesDecode } from "#/shared/lib/decoder";

// const markersMap: Marker[] = [];
// Mapbox.setAccessToken(
//   "pk.eyJ1IjoidXNtYW55dW51c292IiwiYSI6ImNtMzc5OHdsODBkMGgybnJ4ZTl1NGRycWQifQ.lE36CiZ9JzFzc5oVTvG0Lg"
// );

export function MapContainer() {
  const map = useRef<typeof Map | null>(null);
  // const mapCamera = useRef<Camera | null>(null);
  const { setDeparture, places, setShape, shape } = useRoute();

  // function createRoute(routes: any[]) {
  //   if (map.current) {
  //     map.current.addSource("route-source", {
  //       type: "geojson",
  //       data: {
  //         type: "FeatureCollection",
  //         features: routes.map((route) => ({
  //           type: "Feature",
  //           geometry: route.geometry,
  //         })),
  //       },
  //     });

  //     map.current.addLayer({
  //       id: "route-layer-border1",
  //       type: "line",
  //       source: "route-source",
  //       layout: {
  //         "line-join": "round",
  //         "line-cap": "round",
  //       },
  //       paint: {
  //         "line-color": "#b8c1cc",
  //         "line-width": 10,
  //       },
  //     });

  //     map.current.addLayer({
  //       id: "route-layer-border2",
  //       type: "line",
  //       source: "route-source",
  //       layout: {
  //         "line-join": "round",
  //         "line-cap": "round",
  //       },
  //       paint: {
  //         "line-color": "#fff",
  //         "line-width": 8,
  //       },
  //     });

  //     map.current.addLayer({
  //       id: "route-layer",
  //       type: "line",
  //       source: "route-source",
  //       layout: {
  //         "line-join": "round",
  //         "line-cap": "round",
  //       },
  //       paint: {
  //         "line-color": "#13c371",
  //         "line-width": 4,
  //       },
  //     });
  //   }
  // }

  // function clearRoute() {
  //   if (map.current) {
  //     if (map.current.getLayer("route-layer-border1")) {
  //       map.current.removeLayer("route-layer-border1");
  //     }

  //     if (map.current.getLayer("route-layer-border2")) {
  //       map.current.removeLayer("route-layer-border2");
  //     }

  //     if (map.current.getLayer("route-layer")) {
  //       map.current.removeLayer("route-layer");
  //     }

  //     if (map.current.getSource("route-source")) {
  //       map.current.removeSource("route-source");
  //     }
  //   }
  // }

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const pin: [number, number] = [55.947499, 54.726141];

        const { data } = await axios.get(
          `http://localhost:8082/api/intsearch?q=${pin[1]},${pin[0]}`
        );

        setDeparture({ ...data, pin });
      });
    }
  }, []);

  useEffect(() => {
    // if (mapCamera.current && places.length > 0) {
    //   mapCamera.current.setCamera({
    //     centerCoordinate: places[places.length - 1].pin,
    //     zoomLevel: 14.9,
    //     animationMode: "flyTo",
    //   });
    //   if (places.slice(1).length > 0) {
    //     const q = places.map((p) => `${p.pin[1]},${p.pin[0]}`).join(";");
    //     axios
    //       .get(`http://localhost:8082/api/directions?q=${q}`)
    //       .then(({ data }) => {
    //         if (data?.routes && data?.routes.length > 0) {
    //           // createRoute(data?.routes || []);
    //           const route = data?.routes[0];
    //           if (route) {
    //             const coordinates = route.geometry.coordinates; // Все точки маршрута
    //             const bbox = coordinates.reduce(
    //               (acc: any, [lng, lat]: any) => {
    //                 acc[0] = Math.min(acc[0], lng); // minLng
    //                 acc[1] = Math.min(acc[1], lat); // minLat
    //                 acc[2] = Math.max(acc[2], lng); // maxLng
    //                 acc[3] = Math.max(acc[3], lat); // maxLat
    //                 return acc;
    //               },
    //               [Infinity, Infinity, -Infinity, -Infinity] // Инициализация
    //             );
    //           }
    //         }
    //       });
    //   }
    // }
  }, [places]);

  useEffect(() => {
    mmrgl.baseApiUrl = "http://localhost:8082/api/map";
    mmrgl.accessToken =
      "047a0e88012b06078a8a4beb038b2da88f0c1e5cb0af885980bcf32a2c352fd3";

    const map = new mmrgl.Map({
      container: "map",
      zoom: 9,
      center: [37.6165, 55.7505],
      style: "mmr://api/styles/main_style.json",
    });

    return () => {
      if (map) map.remove();
    };
  }, []);

  return <div id="map" style={styles.root} />;

  // <MapView
  //   style={styles.root}
  //   ref={map}
  //   styleURL="mapbox://styles/mapbox/streets-v12"
  //   localizeLabels={{ locale: "ru-RU" }}
  // >
  //   <Camera
  //     ref={mapCamera}
  //     zoomLevel={9}
  //     centerCoordinate={[55.947499, 54.726141]}
  //   />

  //   {places.map((place, index) => (
  //     <MarkerView key={`marker-${index}`} coordinate={place.pin}>
  //       <View
  //         style={[
  //           styles.markerRoot,
  //           { backgroundColor: index === 0 ? "#fc5230" : "#5c5a57" },
  //         ]}
  //       >
  //         <View style={styles.markerPoint} />
  //       </View>
  //     </MarkerView>
  //   ))}
  // </MapView>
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
