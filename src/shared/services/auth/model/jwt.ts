import {
  attach,
  createEffect,
  createEvent,
  createStore,
  sample,
} from "effector";

import { AuthClient } from "#/shared/lib/oauth-client";

const getJwtFromGuestiaFx = createEffect((guesta: AuthClient) =>
  guesta.getJWT()
);

const jwtChanged = createEvent<string | null>();
const $jwt = createStore<string | null>(null);

sample({
  clock: [jwtChanged, getJwtFromGuestiaFx.doneData],
  fn: (jwt) => (jwt ? jwt : null),
  target: $jwt,
});

export const jwtModel = {
  outputs: {
    $jwt,
  },
  internals: {
    jwtChanged,
    getJwtFromGuestiaFx,
  },
};
