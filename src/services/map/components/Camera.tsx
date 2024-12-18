import {
  CameraOptions,
  LngLatBoundsLike,
  LngLatLike,
  PaddingOptions,
} from "maplibre-gl";
import { useEffect } from "react";

import { useMap } from "../context";

type CameraBounds = {
  ne: Position;
  sw: Position;
};
type CameraPadding = {
  /** Left padding in points */
  paddingLeft: number;
  /** Right padding in points */
  paddingRight: number;
  /** Top padding in points */
  paddingTop: number;
  /** Bottom padding in points */
  paddingBottom: number;
};
type CameraBoundsWithPadding = Partial<CameraPadding> & CameraBounds;
type Position = [number, number];
type CameraAnimationMode = "flyTo" | "easeTo" | "linearTo" | "moveTo" | "none";
interface CameraStop {
  /** Allows static check of the data type. For internal use only. */
  readonly type?: "CameraStop";
  /** The location on which the map should center. */
  centerCoordinate?: Position;
  /** The corners of a box around which the map should bound. Contains padding props for backwards
   * compatibility; the root `padding` prop should be used instead. */
  bounds?: CameraBoundsWithPadding;
  /** The heading (orientation) of the map. */
  heading?: number;
  /** The pitch of the map. */
  pitch?: number;
  /** The zoom level of the map. */
  zoomLevel?: number;
  /** The viewport padding in points. */
  padding?: CameraPadding;
  /** The duration the map takes to animate to a new configuration. */
  animationDuration?: number;
  /** The easing or path the camera uses to animate to a new configuration. */
  animationMode?: CameraAnimationMode;
}

export interface CameraRef {
  setCamera(props: CameraStop): void;
  zoomTo(zoomLevel: number, animationDuration?: number): void;
  moveTo(centerCoordinate: Position, animationDuration?: number): void;
  flyTo(centerCoordinate: Position, animationDuration?: number): void;
  fitBounds(
    northEastCoordinates: Position,
    southWestCoordinates: Position,
    padding?: number | number[],
    animationDuration?: number
  ): void;
  fitBoundsToRadius(
    center: Position,
    radius: number,
    padding?: number | number[],
    animationDuration?: number
  ): void;
}

export function Camera(props: {
  defaultSettings?: CameraOptions;
  api?: (props: CameraRef | null) => void;
}) {
  const { map } = useMap();

  useEffect(() => {
    if (!map) return;

    if (props.defaultSettings?.zoom) {
      map.setZoom(props.defaultSettings.zoom);
    }

    if (props.defaultSettings?.center) {
      map.flyTo({
        center: props.defaultSettings.center,
        duration: 0,
        animate: false,
      });
    }
  }, [map]);

  if (props.api) {
    props.api({
      fitBoundsToRadius(
        center: Position,
        radius: number,
        padding: number | number[] = 0,
        animationDuration = 0
      ) {
        const earthRadius = 6371000;

        const lat = center[1];
        const lng = center[0];
        const latRadius = (radius / earthRadius) * (180 / Math.PI);
        const lngRadius =
          (radius / (earthRadius * Math.cos((lat * Math.PI) / 180))) *
          (180 / Math.PI);

        const bounds: LngLatBoundsLike = [
          [lng - lngRadius, lat - latRadius],
          [lng + lngRadius, lat + latRadius],
        ];

        if (map) {
          map.fitBounds(bounds, {
            padding: buildMapboxGlPadding(padding),
            duration: animationDuration,
          });
        }
      },
      fitBounds(
        northEastCoordinates: Position,
        southWestCoordinates: Position,
        padding: number | number[] = 0,
        animationDuration = 0
      ) {
        if (map) {
          map.fitBounds(
            [
              northEastCoordinates.slice(0, 2) as [number, number],
              southWestCoordinates.slice(0, 2) as [number, number],
            ],
            {
              padding: buildMapboxGlPadding(padding),
              duration: animationDuration,
            }
          );
        }
      },
      flyTo(centerCoordinate: Position, animationDuration = 2000) {
        if (map) {
          map.flyTo({
            center: centerCoordinate.slice(0, 2) as [number, number],
            duration: animationDuration,
          });
        }
      },
      moveTo(centerCoordinate: Position, animationDuration = 0) {
        if (map) {
          map.easeTo({
            center: centerCoordinate.slice(0, 2) as [number, number],
            duration: animationDuration,
          });
        }
      },
      zoomTo(zoomLevel: number, animationDuration = 2000) {
        if (map) {
          map.flyTo({
            zoom: zoomLevel,
            duration: animationDuration,
          });
        }
      },
      setCamera(props: CameraStop) {
        if (!map) {
          return;
        }

        const {
          centerCoordinate,
          bounds,
          zoomLevel,
          heading,
          pitch,
          padding,
          animationDuration = 2000,
        } = props;

        let options: CameraOptions = {
          center: centerCoordinate?.slice(0, 2) as [number, number],
          zoom: zoomLevel ?? map.getZoom(),
          bearing: heading ?? map.getBearing(),
          pitch: pitch ?? map.getPitch(),
        };

        if (bounds?.ne && bounds?.sw) {
          const newCameraTransform = map.cameraForBounds(
            [bounds.ne as LngLatLike, bounds.sw as LngLatLike],
            {
              ...options,
              padding:
                padding?.paddingTop &&
                padding?.paddingRight &&
                padding?.paddingBottom &&
                padding?.paddingLeft
                  ? buildMapboxGlPadding([
                      padding.paddingTop,
                      padding.paddingRight,
                      padding.paddingBottom,
                      padding.paddingLeft,
                    ])
                  : undefined,
            }
          );
          options = { ...options, ...newCameraTransform };
        }

        switch (props.animationMode) {
          default:
          case "easeTo":
          case "linearTo":
            map.easeTo({ ...options, duration: animationDuration });
            break;
          case "flyTo":
            map.flyTo({ ...options, duration: animationDuration });
            break;
          case "moveTo":
          case "none":
            map.jumpTo(options);
            break;
        }
      },
    });
  }

  return null;
}

function isArray<T>(value: T | ArrayLike<T>): value is ArrayLike<T> {
  return (value as ArrayLike<T>).length !== undefined;
}

function buildMapboxGlPadding(
  padding?: number | number[]
): number | PaddingOptions | undefined {
  if (padding === undefined) {
    // undefined
    return undefined;
  } else if (!isArray(padding)) {
    // padding
    return padding;
  } else {
    // Array
    if (padding.length === 0) {
      // []
      return undefined;
    } else if (padding.length < 2) {
      // [padding]
      return padding[0];
    } else if (padding.length < 4) {
      // [vertical, horizontal]
      return {
        left: padding[0],
        right: padding[0],
        top: padding[1],
        bottom: padding[1],
      };
    } else {
      // [top, right, bottom, left]
      return {
        top: padding[0],
        right: padding[1],
        bottom: padding[2],
        left: padding[3],
      };
    }
  }
}
