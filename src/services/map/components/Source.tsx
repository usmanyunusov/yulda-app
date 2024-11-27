import { useCallback, useEffect, useState } from "react";
import { SourceSpecification } from "maplibre-gl";

import { useMap } from "../context";

type SourceRefProps = React.PropsWithChildren<{
  id: string;
  source: SourceSpecification;
}>;

export function Source(props: SourceRefProps) {
  const { map } = useMap();

  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (!map) return;

    map.addSource(props.id, props.source);
    setLoad(true);

    return () => {
      if (map.style && map.style._loaded && map.getSource(props.id)) {
        const allLayers = map.getStyle()?.layers;

        if (allLayers) {
          for (const layer of allLayers) {
            // @ts-ignore (2339) source does not exist on all layer types
            if (layer.source === props.id) {
              map.removeLayer(layer.id);
            }
          }
        }

        map.removeSource(props.id);
      }
    };
  }, [map, props.source]);

  return load && props.children;
}
