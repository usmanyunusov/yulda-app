import { createEffect, createEvent, createStore, sample } from "effector";

import { type AuthClient } from "#/shared/lib/oauth-client";

const getJwtFromGuestiaFx = createEffect((guesta: AuthClient) =>
  guesta.getJWT()
);

const jwtChanged = createEvent<string | null>('jwtChanged');
const $jwt = createStore<string | null>(null);

sample({
  clock: [jwtChanged, getJwtFromGuestiaFx.doneData],
  fn: (jwt) => (jwt ? jwt : null),
  target: $jwt,
});

export const jwtModel = {
  inputs: {
    jwtChanged
  },
  outputs: {
    $jwt,
  },
  internals: {
    jwtChanged,
    getJwtFromGuestiaFx,
  },
};
