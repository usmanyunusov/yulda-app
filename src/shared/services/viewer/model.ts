import {
  trackNetworkStatus,
  trackPageVisibility,
  //   trackGeolocation,
} from "@withease/web-api";
import { createEvent, createStore } from "effector";

import { composer } from "#/shared/lib/composer";

const viewerServiceStarted = createEvent();
const viewerServiceStopped = createEvent();

const $appInited = createStore(false)
  .on(composer.outputs.appInited, () => true)
  .on(composer.outputs.appStopped, () => false);

const $appNotInited = $appInited.map((isInit) => !isInit);

const networkStatus = trackNetworkStatus({
  setup: viewerServiceStarted,
  teardown: viewerServiceStopped,
});

const pageVisibility = trackPageVisibility({
  setup: viewerServiceStarted,
  teardown: viewerServiceStopped,
});

// const geolocation = trackGeolocation({
//   providers: [
//     () => {
//       return {};
//     },
//   ],
// });

export default {
  inputs: {
    viewerServiceStarted,
    viewerServiceStopped,
  },
  outputs: {
    appStopped: composer.outputs.appStopped,
    appInited: composer.outputs.appInited,
    $appInited,
    $appNotInited,
    $isPageVisible: pageVisibility.$visible,
    $isPageHidden: pageVisibility.$hidden,
    pageBecomesVisible: pageVisibility.visible,
    pageBecomesHidden: pageVisibility.hidden,
    networkOnline: networkStatus.online,
    networkOffline: networkStatus.offline,
    $networkOffline: networkStatus.$offline,
    $networkOnline: networkStatus.$online,
  },
};
