import {
  attach,
  createEffect,
  createEvent,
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

const reset = createEvent();

const $guestia = createStore<AuthClient | null>(null, {
  serialize: "ignore",
}).on(createAuthClientFx.doneData, (_, guestia) => guestia);

const guestiaInited = sample({
  clock: $guestia,
  filter: Boolean,
});

const resetFx = attach({
  source: $guestia,
  effect: (guestia) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.reset();
  },
});

sample({
  clock: reset,
  target: resetFx,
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

export const userModel = {
  outputs: {
    $guestia,
    guestiaInited,
  },
  inputs: {
    createGuestiaSubscription,
    reset,
  },
  internals: {
    createAuthClientFx,
  },
};
