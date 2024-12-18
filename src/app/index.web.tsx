import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import {
  Provider as SessionProvider,
  useSession,
} from "#/shared/services/session";
import { init as initPersistedState } from "#/shared/services/persisted";
import { Provider as CreateOrderProvider } from "#/services/create-order";
import { Provider as DragndropDragProvider } from "#/shared/lib/dnd";
import { Provider as SearchOrderProvider } from "#/services/search-order";
import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as LoggedOutViewProvider } from "#/shared/services/shell/logged-out";
import { Provider as PortalProvider } from "#/shared/ui/portal";

import { Shell } from "./shell";

const queryClient = new QueryClient();

function InnerApp() {
  const [isReady, setIsReady] = React.useState(false);
  const { account } = useSession();

  return (
    <LoggedOutViewProvider>
      <Shell />
    </LoggedOutViewProvider>
  );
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
    <SessionProvider>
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
    </SessionProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    height: "100%",
    width: "100%",
    maxWidth: 600,
    marginHorizontal: "auto",
    overflow: "hidden",
  },

  map: {
    flexGrow: 1,
    position: "relative",
    marginBottom: -48,
  },

  order: {
    position: "static",
    height: 288,
    width: "100%",
  },

  handle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  background: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#76746f33",
    shadowRadius: 20,
    marginTop: 24,
    shadowOffset: {
      width: 0,
      height: -4,
    },
  },

  button: {
    position: "absolute",
    flexDirection: "row",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "white",
    shadowColor: "hsla(40, 3%, 45%, 0.1)",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowRadius: 20,
    gap: 8,
  },
});
