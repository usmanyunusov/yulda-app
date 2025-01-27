import { combine, createEvent, createStore, sample } from "effector";
import { createMutation, createQuery } from "@farfetched/core";
import { createAction } from "effector-action";

import { carBrandsFx, carModelsFx, carColorsFx, carTypesFx } from "./api";

const PLACEHOLDERS = [
  "Поиск марки",
  "Поиск модели",
  "Поиск кузова",
  "Поиск цвета",
];
const TITLES = ["Марки", "Модели", "Тип кузова", "Цвета"];

const carBrandsQuery = createQuery({ effect: carBrandsFx });
const carModelsQuery = createQuery({ effect: carModelsFx });
const carColorsQuery = createQuery({ effect: carColorsFx });
const carTypesQuery = createQuery({ effect: carTypesFx });

const $car = createStore<{ id: string; name: string }[]>([]);
const $placeholder = combine($car, (car) => PLACEHOLDERS[car.length] || "");
const $title = combine($car, (car) => TITLES[car.length] || "");
const $list = combine(
  carBrandsQuery.$data,
  carModelsQuery.$data,
  carColorsQuery.$data,
  carTypesQuery.$data,
  $car,
  (brands, models, colors, types, car) => {
    if (car.length === 0) {
      return (brands?.list || []).map((i) => ({ id: i.id, name: i.name }));
    } else if (car.length === 1) {
      return (models?.list || []).map((i) => ({ id: i.id, name: i.name }));
    } else if (car.length === 2) {
      return (types?.list || []).map((i) => ({ id: i.id, name: i.name }));
    } else if (car.length === 3) {
      return (colors?.list || []).map((i) => ({ id: i.id, name: i.name }));
    } else {
      return [];
    }
  }
);

const start = createEvent();
const goBack = createEvent();
const reset = createEvent();
const selectItem = createEvent<{ id: string; name: string }>();

$car
  .on(selectItem, (state, value) => [...state, value])
  .on(goBack, (state) => state.slice(0, -1))
  .reset(reset);

sample({
  clock: start,
  target: carBrandsQuery.refresh,
});

createAction({
  clock: $car.updates,
  target: {
    modelsRefresh: carModelsQuery.refresh,
    colorsRefresh: carColorsQuery.refresh,
    typesRefresh: carTypesQuery.refresh,
  },
  fn: (target, car) => {
    if (car.length === 1) {
      target.modelsRefresh({ id: car[0].id });
    } else if (car.length === 2) {
      target.typesRefresh();
    } else if (car.length === 3) {
      target.colorsRefresh();
    }
  },
});

export const apiModel = {
  inputs: {
    start,
    selectItem,
    goBack,
    reset,
  },
  outputs: {
    $list,
    $placeholder,
    $title,
    $car,
  },
};
