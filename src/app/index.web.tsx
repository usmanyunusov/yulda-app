import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider as EffectorProvider } from "effector-react";

import { Provider as CreateOrderProvider } from "#/services/create-order";
import { Provider as DragndropDragProvider } from "#/shared/lib/dnd";
import { Provider as SearchOrderProvider } from "#/services/search-order";
import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as PortalProvider } from "#/shared/ui/portal";

import { init as initPersistedState } from "#/shared/services/persisted";
import { scope } from "#/shared/lib/composer";

import { Shell } from "./shell";

const queryClient = new QueryClient();

function InnerApp() {
  return <Shell />;
}

export default function App() {
  const [isReady, setReady] = useState(false);

  React.useEffect(() => {
    Promise.all([initPersistedState()]).then(() => setReady(true));
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <EffectorProvider value={scope}>
      <SafeAreaProvider>
        <GestureHandlerRootView>
          <QueryClientProvider client={queryClient}>
            <ModalStateProvider>
              <CreateOrderProvider>
                <SearchOrderProvider>
                  <PortalProvider>
                    <DragndropDragProvider>
                      <InnerApp />
                    </DragndropDragProvider>
                  </PortalProvider>
                </SearchOrderProvider>
              </CreateOrderProvider>
            </ModalStateProvider>
          </QueryClientProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </EffectorProvider>
  );
}
