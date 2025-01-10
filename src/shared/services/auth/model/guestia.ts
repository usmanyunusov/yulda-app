import {
  createEffect,
  createStore,
  type EventCallable,
  sample,
  scopeBind,
} from "effector";

import { AuthClient } from "#/shared/lib/oauth-client";

const createAuthClientFx = createEffect(() => {
  return new AuthClient({
    uid: "asd",
    schema: {},
  });
});

const $guestia = createStore<AuthClient | null>(null, {
  serialize: "ignore",
}).on(createAuthClientFx.doneData, (_, guestia) => guestia);

const guestiaInited = sample({
  clock: $guestia,
  filter: Boolean,
});

const createGuestiaSubscription = <T>(
  type: string,
  event: EventCallable<T>
) => {
  const emitFx = createEffect((guestia: AuthClient) => {
    guestia.on(type, scopeBind(event));
  });

  emitFx.fail.watch(console.error);

  sample({
    clock: guestiaInited,
    target: emitFx,
  });
};

export const guestiaModel = {
  outputs: {
    $guestia,
    guestiaInited,
  },
  inputs: {
    createGuestiaSubscription,
  },
  internals: {
    createAuthClientFx,
  },
};
