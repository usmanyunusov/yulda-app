import { createEvent, sample } from "effector";

import { requestService } from "#/shared/services/request";

import { userModel } from "./user";
import { jwtModel } from "./jwt";
import { authorizeModel } from "./authorize";
import { loginModel } from "./login";
import { logoutModel } from "./logout";

const start = createEvent();

userModel.inputs.createGuestiaSubscription(
  "jwt_changed",
  jwtModel.internals.jwtChanged
);

sample({
  clock: start,
  target: userModel.internals.createAuthClientFx,
});

sample({
  clock: userModel.outputs.guestiaInited,
  target: jwtModel.internals.getJwtFromGuestiaFx,
});

sample({
  clock: jwtModel.outputs.$jwt,
  target: requestService.internals.fillJwt,
});

sample({
  clock: userModel.outputs.guestiaInited,
  target: authorizeModel.internals.authorizeFx,
});

export const apiModel = {
  inputs: {
    start,
    ...userModel.inputs,
    ...authorizeModel.inputs,
    ...loginModel.inputs,
    ...logoutModel.inputs,
  },
  outputs: {
    ...userModel.outputs,
    ...authorizeModel.outputs,
    ...loginModel.outputs,
    ...logoutModel.outputs,
    ...jwtModel.outputs,
  },
};
