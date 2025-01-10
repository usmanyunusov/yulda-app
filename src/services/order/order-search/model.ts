import { combine, createApi, createEvent, createStore } from "effector";

import { type ICity } from "#/shared/api/dispetcher";

const setDeparture = createEvent<ICity | null>();
const setDestinations = createEvent<ICity[]>();
const setStartAt = createEvent<string>();
const setShape = createEvent<string | null>();
const setCollections = createEvent<any | null>();

const $departure = createStore<ICity | null>(null);
const $destinations = createStore<ICity[]>([]);
const $startAt = createStore<string>("");
const $shape = createStore<string | null>(null);
const $collections = createStore<any | null>(null);

const $places = combine($departure, $destinations, (departure, destinations) =>
  departure ? [departure, ...destinations] : []
);

$departure.on(setDeparture, (_, value) => value);
$destinations.on(setDestinations, (_, value) => value);
$startAt.on(setStartAt, (_, value) => value);
$shape.on(setShape, (_, value) => value);
$collections.on(setCollections, (_, value) => value);

export const api = {
  inputs: {
    setDeparture,
    setDestinations,
    setStartAt,
    setShape,
    setCollections,
  },
  outputs: {
    $departure,
    $destinations,
    $startAt,
    $shape,
    $collections,
    $places,
  },
};
