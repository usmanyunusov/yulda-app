import "react-native-url-polyfill/auto";

import React, { useState } from "react";
import * as ScreenOrientation from "expo-screen-orientation";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider as EffectorProvider } from "effector-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as DragndropDragProvider } from "#/shared/lib/dnd";
import { Provider as PortalProvider } from "#/shared/ui/portal";

import { isAndroid, isIOS } from "#/shared/lib/detection";
import { scope } from "#/shared/lib/composer";

import { Splash } from "#/app/splash";
import { Shell } from "#/app/shell";

SplashScreen.preventAutoHideAsync();

if (isIOS) {
  SystemUI.setBackgroundColorAsync("black");
}

if (isAndroid) {
  ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
}

const queryClient = new QueryClient();

function InnerApp() {
  return (
    <Splash isReady={true}>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView>
          <Shell />
        </GestureHandlerRootView>
      </QueryClientProvider>
    </Splash>
  );
}

export default function App() {
  return (
    <EffectorProvider value={scope}>
      <ModalStateProvider>
        <PortalProvider>
          <SafeAreaProvider>
            <DragndropDragProvider>
              <InnerApp />
            </DragndropDragProvider>
          </SafeAreaProvider>
        </PortalProvider>
      </ModalStateProvider>
    </EffectorProvider>
  );
}
