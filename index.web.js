import { registerRootComponent } from "expo";
import { scopeBind } from "effector";

import App from "#/app";
import { composer, scope } from "#/shared/lib/composer";

scopeBind(composer.inputs.startApp, { scope })();
registerRootComponent(App);
