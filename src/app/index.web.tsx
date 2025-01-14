import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as EffectorProvider } from "effector-react";

import { Shell } from "#/app/shell";

import { Provider as ModalStateProvider } from "#/shared/services/modals";
import { Provider as PortalProvider } from "#/shared/ui/portal";
import { ThemeProvider as AlfProvider } from "#/shared/lib/alf";
import { ThemeProvider } from "#/shared/lib/theme-context";
import { scope, useModel } from "#/shared/lib/composer";
import { authService } from "#/shared/services/auth";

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

  if (!isReady) return null;

  return (
    <AlfProvider theme={defaultTheme}>
      <ThemeProvider theme={defaultTheme}>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView>
            <Shell />
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ThemeProvider>
    </AlfProvider>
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
