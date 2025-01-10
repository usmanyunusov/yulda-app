import { attach, createEvent, createStore, sample } from "effector";
import { UserInfo } from "#/shared/lib/oauth-client";

import { guestiaModel } from "./guestia";

const fetchUserDataFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.fetchUserData();
  },
});

const userChanged = createEvent<UserInfo | null>();
const $user = createStore<UserInfo | null>(null);

sample({
  clock: [userChanged, fetchUserDataFx.doneData],
  fn: (user) => (user ? user : null),
  target: $user,
});

export const userModel = {
  outputs: {
    $user,
  },
  internals: {
    fetchUserDataFx,
    userChanged,
  },
};
