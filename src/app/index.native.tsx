import "react-native-url-polyfill/auto";

import { useEffect, useState } from "react";
import * as ScreenOrientation from "expo-screen-orientation";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as EffectorProvider } from "effector-react";

import { Splash } from "#/app/splash";
import { Shell } from "#/app/shell";

import { KeyboardControllerProvider } from "#/shared/hooks";
import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as PortalProvider } from "#/shared/ui/portal";
import { ThemeProvider as AlfProvider } from "#/shared/lib/alf";
import { ThemeProvider } from "#/shared/lib/theme-context";
import { isAndroid, isIOS } from "#/shared/lib/detection";
import { scope, useModel } from "#/shared/lib/composer";
import { authService } from "#/shared/services/auth";

SplashScreen.preventAutoHideAsync();

if (isIOS) {
  SystemUI.setBackgroundColorAsync("black");
}

if (isAndroid) {
  ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
}

const queryClient = new QueryClient();

function InnerApp() {
  const [isReady, setIsReady] = useState(false);
  const defaultTheme = "light";

  const { stores } = useModel({
    authIsReady: authService.outputs.$isReady,
  });

  useEffect(() => {
    setIsReady(stores.authIsReady);
  }, [stores.authIsReady]);

  return (
    <AlfProvider theme={defaultTheme}>
      <ThemeProvider theme={defaultTheme}>
        <Splash isReady={isReady}>
          <QueryClientProvider client={queryClient}>
            <GestureHandlerRootView>
              <Shell />
            </GestureHandlerRootView>
          </QueryClientProvider>
        </Splash>
      </ThemeProvider>
    </AlfProvider>
  );
}

export default function App() {
  return (
    <EffectorProvider value={scope}>
      <KeyboardControllerProvider>
        <ModalStateProvider>
          <PortalProvider>
            <SafeAreaProvider>
              <InnerApp />
            </SafeAreaProvider>
          </PortalProvider>
        </ModalStateProvider>
      </KeyboardControllerProvider>
    </EffectorProvider>
  );
}
