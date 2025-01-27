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

const createUserCarFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia, params: { carInfo: string; carNumber?: string }) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.createUserCar(params);
  },
});

const deleteUserCarFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.deleteUserCar();
  },
});

const toggleUserIsDriverFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia, params: { type: "passenger" | "driver" }) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.toggleUserIdDriver(params.type);
  },
});

const setUserFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia, user: UserInfo) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    guestia.setUser(user);
  },
});

const userModelStart = createEvent();

const userChanged = createEvent<UserInfo | null>();
const setUser = createEvent<UserInfo>();
const createUserCar = createEvent<{ carInfo: string; carNumber?: string }>();
const createdUserCar = createEvent();
const deleteUserCar = createEvent();
const deletedUserCar = createEvent();
const toggleUserIsDriver = createEvent<{ type: "passenger" | "driver" }>();
const toggledUserIsDriver = createEvent();

const $user = createStore<UserInfo | null>(null);
const $isDriver = $user.map((user) => (user ? user.is_driver : false));

sample({
  clock: [userChanged, fetchUserDataFx.doneData],
  fn: (user) => (user ? user : null),
  target: $user,
});

sample({ clock: setUser, target: setUserFx });
sample({ clock: createUserCar, target: createUserCarFx });
sample({ clock: deleteUserCar, target: deleteUserCarFx });
sample({ clock: toggleUserIsDriver, target: toggleUserIsDriverFx });

sample({ clock: createUserCarFx.done, fn: () => {}, target: createdUserCar });
sample({ clock: deleteUserCarFx.done, fn: () => {}, target: deletedUserCar });
sample({
  clock: toggleUserIsDriverFx.done,
  fn: () => {},
  target: toggledUserIsDriver,
});

export const userModel = {
  inputs: {
    userModelStart,
    setUser,
    createUserCar,
    deleteUserCar,
    toggleUserIsDriver,
  },
  outputs: {
    $user,
    $isDriver,
    createdUserCar,
    deletedUserCar,
    toggledUserIsDriver,
  },
  internals: {
    fetchUserDataFx,
    userChanged,
  },
};
