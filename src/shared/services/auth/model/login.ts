import { attach, createEvent, sample } from "effector";

import { userModel } from "./user";
import { type AvailableLoginMethods } from "#/shared/lib/oauth-client";

const loginFx = attach({
  source: userModel.outputs.$guestia,
  effect: (guestia, type: AvailableLoginMethods) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.login(type);
  },
});

const login = createEvent<AvailableLoginMethods>();
const loggedIn = createEvent();
const loginFailed = createEvent();

sample({ clock: login, target: loginFx });
sample({ clock: loginFx.done, target: loggedIn });

export const loginModel = {
  inputs: {
    login,
  },
  outputs: {
    loggedIn,
    loginFailed,
  },
  internals: {
    loginFx,
    loginFailed,
  },
};
