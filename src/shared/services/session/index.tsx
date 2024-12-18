import React from "react";
import { SessionApiContext, SessionStateContext } from "./types";
import * as persisted from "#/shared/services/persisted";
import { getInitialState } from "./reducer";

export type { SessionAccount } from "./types";

const StateContext = React.createContext<SessionStateContext>({
  account: undefined,
  hasSession: false,
});

const ApiContext = React.createContext<SessionApiContext>({
  // createAccount: async () => {},
  login: async () => {},
  // logoutCurrentAccount: async () => {},
  // logoutEveryAccount: async () => {},
  // resumeSession: async () => {},
  // removeAccount: () => {},
});

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const cancelPendingTask = useOneTaskAtATime();

  const [state, setState] = React.useState(
    getInitialState(persisted.get("session"))
  );

  const login = React.useCallback<SessionApiContext["login"]>(
    async (params) => {
      const signal = cancelPendingTask();
      // const {  account } = await createAgentAndLogin(
      //   params,
      //   onAgentSessionChange
      // );

      if (signal.aborted) {
        return;
      }
    },
    [cancelPendingTask]
  );

  React.useEffect(() => {
    return persisted.onUpdate("session", (nextSession) => {
      const synced = nextSession;

      console.log(synced);
    });
  }, [state]);

  const stateContext = React.useMemo(
    () => ({
      account: state.account,
      hasSession: !!state.account,
    }),
    [state]
  );

  const api = React.useMemo(
    () => ({
      login,
    }),
    [login]
  );

  return (
    <StateContext.Provider value={stateContext}>
      <ApiContext.Provider value={api}>{children}</ApiContext.Provider>
    </StateContext.Provider>
  );
}

function useOneTaskAtATime() {
  const abortController = React.useRef<AbortController | null>(null);
  const cancelPendingTask = React.useCallback(() => {
    if (abortController.current) {
      abortController.current.abort();
    }
    abortController.current = new AbortController();
    return abortController.current.signal;
  }, []);
  return cancelPendingTask;
}

export function useSession() {
  return React.useContext(StateContext);
}

export function useSessionApi() {
  return React.useContext(ApiContext);
}
