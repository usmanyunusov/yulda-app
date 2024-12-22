import { attach, createEvent, sample } from 'effector';

import { authorizeModel } from './authorize';
import { userModel } from './user';

const { resetAuthStatus } = authorizeModel.inputs;

const logoutFx = attach({
  source: userModel.outputs.$guestia,
  effect: (guestia) => {
    if (!guestia) {
      throw new Error('Guestia method called before initialization');
    }

    return guestia.logout();
  },
});

const logout = createEvent();
const loggedOut = createEvent();

sample({ clock: logout, target: logoutFx });
sample({ clock: logoutFx.done, target: [loggedOut, resetAuthStatus] });

export const logoutModel = {
  inputs: {
    logout,
  },
  outputs: {
    loggedOut,
  },
  internals: {
    logoutFx,
  },
};
