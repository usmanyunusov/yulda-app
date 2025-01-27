import { createEvent, sample } from "effector";

import { requestService } from "#/shared/services/request";

import { guestiaModel } from "./guestia";
import { jwtModel } from "./jwt";
import { authorizeModel } from "./authorize";
import { loginModel } from "./login";
import { logoutModel } from "./logout";
import { userModel } from "./user";

const start = createEvent();

guestiaModel.inputs.createGuestiaSubscription(
  "jwt_changed",
  jwtModel.internals.jwtChanged
);

guestiaModel.inputs.createGuestiaSubscription(
  "user_info_changed",
  userModel.internals.userChanged
);

sample({
  clock: start,
  target: guestiaModel.internals.createAuthClientFx,
});

sample({
  clock: start,
  target: userModel.inputs.userModelStart,
});

sample({
  clock: guestiaModel.outputs.guestiaInited,
  target: jwtModel.internals.getJwtFromGuestiaFx,
});

sample({
  clock: jwtModel.outputs.$jwt,
  target: requestService.internals.fillJwt,
});

sample({
  clock: guestiaModel.outputs.guestiaInited,
  target: authorizeModel.internals.authorizeFx,
});

sample({
  clock: [
    loginModel.outputs.loggedIn,
    authorizeModel.internals.authorizeFx.done,
  ],
  target: userModel.internals.fetchUserDataFx,
});

export const apiModel = {
  inputs: {
    start,
    ...guestiaModel.inputs,
    ...authorizeModel.inputs,
    ...loginModel.inputs,
    ...logoutModel.inputs,
    ...userModel.inputs,
  },
  outputs: {
    ...guestiaModel.outputs,
    ...userModel.outputs,
    ...authorizeModel.outputs,
    ...loginModel.outputs,
    ...logoutModel.outputs,
    ...jwtModel.outputs,
  },
};
