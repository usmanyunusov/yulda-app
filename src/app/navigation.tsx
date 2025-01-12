import React from "react";
import {
  createNavigationContainerRef,
  NavigationContainer,
} from "@react-navigation/native";

import { HomeScreen } from "#/screens/home";
import { SearchScreen } from "#/screens/search";

import {
  AllNavigatorParams,
  State,
  RouteParams,
  FlatNavigatorParams,
} from "#/shared/lib/routes/types";
import { isNative } from "#/shared/lib/detection";
import { buildStateObject } from "#/shared/lib/routes/helpers";
import { createNativeStackNavigatorWithAuth } from "./createNativeStackNavigatorWithAuth";
import { yuldaTitle } from "#/shared/lib/string/headings";
import { router } from "#/shared/lib/routes";

const navigationRef = createNavigationContainerRef<AllNavigatorParams>();

const Flat = createNativeStackNavigatorWithAuth<FlatNavigatorParams>();

const FlatNavigator = () => {
  const title = (page: string) => yuldaTitle(page);

  return (
    <Flat.Navigator
      screenOptions={{
        animationDuration: 285,
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        headerShown: false,
      }}
    >
      <Flat.Screen
        name="Home"
        getComponent={() => HomeScreen}
        options={{
          title: title("Главная"),
          requireAuth: true,
        }}
      />
      <Flat.Screen
        name="Search"
        getComponent={() => SearchScreen}
        options={{
          title: title("Поиск"),
          requireAuth: true,
          freezeOnBlur: false,
        }}
      />
    </Flat.Navigator>
  );
};

const LINKING = {
  // TODO figure out what we are going to use
  prefixes: ["yulda://", "https://yulda.ru"],

  getPathFromState(state: State) {
    // find the current node in the navigation tree
    let node = state.routes[state.index || 0];
    while (node.state?.routes && typeof node.state?.index === "number") {
      node = node.state?.routes[node.state?.index];
    }

    // build the path
    const route = router.matchName(node.name);
    if (typeof route === "undefined") {
      return "/"; // default to home
    }
    return route.build((node.params || {}) as RouteParams);
  },

  getStateFromPath(path: string) {
    const [name, params] = router.matchPath(path);

    if (path.includes("intent/")) {
      if (isNative) return;
      return buildStateObject("Flat", "Home", params);
    }

    if (isNative) {
      if (name === "Search") {
        return buildStateObject("SearchTab", "Search", params);
      }
      if (name === "Notifications") {
        return buildStateObject("NotificationsTab", "Notifications", params);
      }
      if (name === "Home") {
        return buildStateObject("HomeTab", "Home", params);
      }
      if (name === "Messages") {
        return buildStateObject("MessagesTab", "Messages", params);
      }
      // if the path is something else, like a post, profile, or even settings, we need to initialize the home tab as pre-existing state otherwise the back button will not work
      return buildStateObject("HomeTab", name, params, [
        {
          name: "Home",
          params: {},
        },
      ]);
    } else {
      const res = buildStateObject("Flat", name, params);
      return res;
    }
  },
};

function RoutesContainer({ children }: React.PropsWithChildren<{}>) {
  function onReady() {
    console.log("Navigation ready...");
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={LINKING}
      onReady={onReady}
    >
      {children}
    </NavigationContainer>
  );
}

export { RoutesContainer, FlatNavigator };
