import {
  attach,
  createEffect,
  createEvent,
  createStore,
  type EventCallable,
  fork,
  sample,
  scopeBind,
} from "effector";
import { debounce, readonly } from "patronum";

enum AppType {
  PLATFORM = "platform",
  PRODUCT = "product",
}

type RegisterModel = {
  name: string;
  type: AppType;
  service: {
    start?: EventCallable<void>;
    stop?: EventCallable<void>;
  };
};

type Service<T> = {
  importMetaUrl: string;
  lifecycle?: {
    start?: EventCallable<void>;
    stop?: EventCallable<void>;
  };
  api: T;
};

const scope = fork();

export function getModelMeta(path: string) {
  try {
    const matches = path.match(/.*\/src\/(?<name>.*?)\/index/);
    const { name } = matches?.groups as { name: string };

    return { name };
  } catch (error) {
    if (error) throw Error(`bad path: ${path}`);
  }

  return null;
}

const hasLogger = Boolean(localStorage.getItem("composer_debug"));
function log(messages: string | string[]) {
  if (hasLogger) {
    console.log(...["%c composer ", "background:#ffdd2d;"].concat(messages));
  }
}

export const registeredModels = {
  [AppType.PLATFORM]: new Map<
    RegisterModel["name"],
    RegisterModel["service"]
  >(),
  [AppType.PRODUCT]: new Map<RegisterModel["name"], RegisterModel["service"]>(),
};

export const preparedModels = {
  [AppType.PLATFORM]: new Map<
    RegisterModel["name"],
    RegisterModel["service"]
  >(),
  [AppType.PRODUCT]: new Map<RegisterModel["name"], RegisterModel["service"]>(),
};

//@ts-ignore
window.appModles = {
  registeredModels,
  preparedModels,
};

let fallback = () => {};

const prepareModelsFx = createEffect(() => {
  registeredModels.platform.forEach((service, name) => {
    preparedModels.platform.set(name, service);
  });

  registeredModels.product.forEach((service, name) => {
    preparedModels.product.set(name, service);
  });
});

const startServicesFx = createEffect<{ type: AppType }, void>(async (model) => {
  const services = preparedModels[model.type];

  if (services.size) {
    log([model.type, "start"]);
  }

  services.forEach(async (lifecycle, name) => {
    try {
      lifecycle.start?.();
      log([`start`, name]);
    } catch (error) {
      console.log({ name, error });
    }
  });

  if (services.size) {
    log([model.type, "done"]);
  }

  services.clear();
});

const startPlatformServicesFx = attach({
  mapParams: () => {
    return { type: AppType.PLATFORM };
  },
  effect: startServicesFx,
});

const startProductServicesFx = attach({
  mapParams: () => {
    return { type: AppType.PRODUCT };
  },
  effect: startServicesFx,
});

const startPlatformServicesAttachFx = attach({
  effect: startPlatformServicesFx,
});
const startProductServicesAttachFx = attach({ effect: startProductServicesFx });

const asyncLoadStart = createEvent();
const startApp = createEvent();
const stopApp = createEvent();
const restartApp = createEvent();

const platfromAllStarted = createEvent();
const productAllStarted = createEvent();

const appInited = readonly(platfromAllStarted);
const appStarted = readonly(productAllStarted);
const appStopped = createEvent();

const $appStarted = createStore(false)
  .on(appStarted, () => true)
  .on(appStopped, () => false);

sample({
  clock: startApp,
  target: [prepareModelsFx, startPlatformServicesAttachFx],
});

sample({
  clock: stopApp,
  target: appStopped,
});

sample({
  clock: restartApp,
  target: [stopApp, startApp],
});

sample({
  clock: startPlatformServicesAttachFx.done,
  target: platfromAllStarted,
});

sample({
  clock: platfromAllStarted,
  target: startProductServicesAttachFx,
});

sample({
  clock: startProductServicesAttachFx.done,
  target: productAllStarted,
});

const asyncLoadEnabledFx = createEffect(async () => {
  fallback = scopeBind(asyncLoadStart);
  log("async load enabled");
});

const asyncLoadFx = createEffect(async () => {
  await startPlatformServicesFx();
  await startProductServicesFx();
});

sample({
  clock: appStarted,
  target: asyncLoadEnabledFx,
});

sample({
  clock: debounce({
    source: asyncLoadStart,
    timeout: 0,
  }),
  target: asyncLoadFx,
});

function registerService(model: RegisterModel) {
  registeredModels[model.type].set(model.name, model.service);
  preparedModels[model.type].set(model.name, model.service);

  if (model.service.stop) {
    sample({
      clock: appStopped,
      target: model.service.stop,
    });

    model.service.stop.watch(() => {
      log(`stop ${model.name}`);
    });
  }

  fallback();
}

function registerPlatformService<T>(service: Service<T>) {
  if (!service.importMetaUrl) {
    throw Error("Добавь в конфиг: `importMetaUrl: import.meta.url`");
  }

  const name = getModelMeta(service.importMetaUrl)?.name;

  if (!name || !service.importMetaUrl.endsWith("index.ts")) {
    throw Error("Сервис должен быть объявлен в корне - model/index.ts");
  }

  if (service.lifecycle) {
    registerService({
      type: AppType.PLATFORM,
      service: service.lifecycle,
      name,
    });
  }

  return {
    ...service.api,
    meta: {
      type: AppType.PLATFORM,
      name,
    },
  };
}

const composer = {
  outputs: {
    appInited,
    appStarted,
    appStopped,
    $appStarted,
  },
  inputs: {
    startApp,
    stopApp,
    restartApp,
  },
};

export { useModel } from "./use-model";
export { registerPlatformService as registerService, composer, scope };
