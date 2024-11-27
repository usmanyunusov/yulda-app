export function coordinatesDecode(str: string, precision = 6) {
  var index = 0,
    lat = 0,
    lng = 0,
    coordinates = [],
    shift = 0,
    result = 0,
    byte = null,
    latitude_change,
    longitude_change,
    factor = Math.pow(10, precision || 6);
  // Coordinates have variable length when encoded, so just keep
  // track of whether we've hit the end of the string. In each
  // loop iteration, a single coordinate is decoded.
  while (index < str.length) {
    // Reset shift, result, and byte
    byte = null;
    shift = 0;
    result = 0;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    latitude_change = result & 1 ? ~(result >> 1) : result >> 1;
    shift = result = 0;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    longitude_change = result & 1 ? ~(result >> 1) : result >> 1;
    lat += latitude_change;
    lng += longitude_change;
    coordinates.push([lng / factor, lat / factor]);
  }
  return coordinates as any;
}

export function coordinatesEncode(
  coordinates: [number, number][],
  precision = 6
): string {
  const factor = Math.pow(10, precision || 6);
  let lastLat = 0;
  let lastLng = 0;
  let result = "";

  for (const [lng, lat] of coordinates) {
    const scaledLat = Math.round(lat * factor);
    const scaledLng = Math.round(lng * factor);

    const deltaLat = scaledLat - lastLat;
    const deltaLng = scaledLng - lastLng;

    lastLat = scaledLat;
    lastLng = scaledLng;

    result += encodeValue(deltaLat) + encodeValue(deltaLng);
  }

  return result;
}

function encodeValue(value: number): string {
  let encoded = "";
  let v = value < 0 ? ~(value << 1) : value << 1;

  while (v >= 0x20) {
    encoded += String.fromCharCode((0x20 | (v & 0x1f)) + 63);
    v >>= 5;
  }
  encoded += String.fromCharCode(v + 63);

  return encoded;
}
