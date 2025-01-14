import { combine, createEvent, createStore, sample } from "effector";
import { createQuery } from "@farfetched/core";

import { type ICity } from "#/shared/api/dispetcher";

import { orderListFx } from "./api";
import { equals } from "patronum";

const searchQuery = createQuery({
  effect: orderListFx,
});

// const start = createEvent<{ query: string }>();

// sample({
//   clock: start,
//   target: searchQuery.start,
// });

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

const started = sample({
  source: {
    departure: $departure,
    destinations: $destinations,
    startAt: $startAt,
  },
  filter: ({ departure, destinations, startAt }) => {
    return !!departure && destinations.length > 0 && !!startAt;
  },
});

sample({
  clock: started,
  source: {
    query: $places.map((places) =>
      places
        .map((place) => place.pin)
        .map((i) => i.join(","))
        .join(";")
    ),
  },
  target: searchQuery.start,
});

export const api = {
  inputs: {
    setDeparture,
    setDestinations,
    setStartAt,
    setShape,
    setCollections,
    // start,
  },
  outputs: {
    $departure,
    $destinations,
    $startAt,
    $shape,
    $collections,
    $places,
    $orders: searchQuery.$data,
  },
};
