import "react-native-gesture-handler"; // must be first

import { registerRootComponent } from "expo";
import { scopeBind } from "effector";

import App from "#/app";
import { composer, scope } from "#/shared/lib/composer";
import { debug } from "patronum";

debug.registerScope(scope, { name: "app_scope" });

scopeBind(composer.inputs.startApp, { scope })();
registerRootComponent(App);
