import React, { useState } from "react";
import { Provider as EffectorProvider } from "effector-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { Provider as DragndropDragProvider } from "#/shared/lib/dnd";
import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as PortalProvider } from "#/shared/ui/portal";
import { scope } from "#/shared/lib/composer";

import { Shell } from "./shell";

const queryClient = new QueryClient();

function InnerApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView>
        <Shell />
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

export default function App() {
  return (
    <EffectorProvider value={scope}>
      <ModalStateProvider>
        <PortalProvider>
          <SafeAreaProvider>
            <InnerApp />
          </SafeAreaProvider>
        </PortalProvider>
      </ModalStateProvider>
    </EffectorProvider>
  );
}
