import { createEvent, sample } from "effector";
import { createForm } from "effector-forms";

import { authService } from "#/shared/services/auth";

const start = createEvent();
const stop = createEvent();

const meCarForm = createForm<{
  carInfo: string;
  carNumber: string;
}>({
  fields: {
    carInfo: {
      init: "",
    },
    carNumber: {
      init: "",
    },
  },
  validateOn: ["submit"],
});

sample({
  clock: [start, authService.outputs.createdUserCar],
  source: authService.outputs.$user,
  filter: Boolean,
  fn: ({ car_info, car_number }) => ({
    carInfo: car_info || "",
    carNumber: car_number || "",
  }),
  target: meCarForm.setInitialForm,
});

sample({
  clock: stop,
  target: meCarForm.resetValues,
});

sample({
  clock: meCarForm.submit,
  filter: meCarForm.$isValid,
  source: meCarForm.$values,
  target: authService.inputs.createUserCar,
});

export const modelApi = {
  inputs: {
    start,
    stop,
  },
  forms: {
    meCarForm,
  },
};
