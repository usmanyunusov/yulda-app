import { attach, createEvent, createStore, sample } from "effector";
import { equals } from "patronum";

import { AuthRequsetStatus, AuthStatus } from "../const";
import { jwtModel } from "./jwt";
import { guestiaModel } from "./guestia";

const authorizeFx = attach({
  source: guestiaModel.outputs.$guestia,
  effect: (guestia) => {
    if (!guestia) {
      throw new Error("Guestia method called before initialization");
    }

    return guestia.authorize();
  },
});

const resetAuthStatus = createEvent();
const $authRequestStatus = createStore(AuthRequsetStatus.Idle);

$authRequestStatus
  .on([authorizeFx], () => AuthRequsetStatus.Pending)
  .on([authorizeFx.done], () => AuthRequsetStatus.Success)
  .on([authorizeFx.fail], () => AuthRequsetStatus.Failure)
  .reset(resetAuthStatus);

const $authStatus = sample({
  source: {
    status: $authRequestStatus,
    jwt: jwtModel.outputs.$jwt,
  },
  fn: ({ status, jwt }) => {
    if (
      status === AuthRequsetStatus.Success ||
      status === AuthRequsetStatus.Failure
    ) {
      return jwt ? AuthStatus.Authorized : AuthStatus.Unauthorized;
    }

    return AuthStatus.Unknown;
  },
});

const $isAuthorized = equals($authStatus, AuthStatus.Authorized);
const $isUnauthorized = equals($authStatus, AuthStatus.Unauthorized);
const authorized = sample({ clock: $isAuthorized, filter: Boolean });
const unauthorized = sample({ clock: $isUnauthorized, filter: Boolean });

export const authorizeModel = {
  inputs: {
    resetAuthStatus,
  },
  outputs: {
    $authStatus,
    $isAuthorized,
    $isUnauthorized,
    $authRequestStatus,
    authorized,
    unauthorized,
  },
  internals: {
    authorizeFx,
  },
};
