import * as React from "react";
import { View } from "react-native";
import {
  createNavigatorFactory,
  EventArg,
  ParamListBase,
  StackActionHelpers,
  StackActions,
  StackNavigationState,
  StackRouter,
  StackRouterOptions,
  useNavigationBuilder,
} from "@react-navigation/native";
import type {
  NativeStackNavigationEventMap,
  NativeStackNavigationOptions,
} from "@react-navigation/native-stack";
import { NativeStackView } from "@react-navigation/native-stack";
import type { NativeStackNavigatorProps } from "@react-navigation/native-stack/src/types";
import { useSession } from "#/shared/services/session";
import {
  useLoggedOutView,
  useLoggedOutViewControls,
} from "#/shared/services/shell/logged-out";
import { isNative, isWeb } from "#/shared/lib/detection";
import { atoms as a } from "#/shared/lib/atoms";

type NativeStackNavigationOptionsWithAuth = NativeStackNavigationOptions & {
  requireAuth?: boolean;
};

function LoggedOut() {
  return <div>Logged</div>;
}

function NativeStackNavigator({
  id,
  initialRouteName,
  children,
  screenListeners,
  screenOptions,
  ...rest
}: NativeStackNavigatorProps) {
  // --- this is copy and pasted from the original native stack navigator ---
  const { state, descriptors, navigation, NavigationContent } =
    useNavigationBuilder<
      StackNavigationState<ParamListBase>,
      StackRouterOptions,
      StackActionHelpers<ParamListBase>,
      NativeStackNavigationOptionsWithAuth,
      NativeStackNavigationEventMap
    >(StackRouter, {
      id,
      initialRouteName,
      children,
      screenListeners,
      screenOptions,
    });
  React.useEffect(
    () =>
      // @ts-expect-error: there may not be a tab navigator in parent
      navigation?.addListener?.("tabPress", (e: any) => {
        const isFocused = navigation.isFocused();

        // Run the operation in the next frame so we're sure all listeners have been run
        // This is necessary to know if preventDefault() has been called
        requestAnimationFrame(() => {
          if (
            state.index > 0 &&
            isFocused &&
            !(e as EventArg<"tabPress", true>).defaultPrevented
          ) {
            // When user taps on already focused tab and we're inside the tab,
            // reset the stack to replicate native behaviour
            navigation.dispatch({
              ...StackActions.popToTop(),
              target: state.key,
            });
          }
        });
      }),
    [navigation, state.index, state.key]
  );

  // --- our custom logic starts here ---
  const { hasSession } = useSession();
  const activeRoute = state.routes[state.index];
  const activeDescriptor = descriptors[activeRoute.key];
  const activeRouteRequiresAuth = activeDescriptor.options.requireAuth ?? false;
  const { showLoggedOut } = useLoggedOutView();

  console.log(hasSession);

  if (!hasSession && (activeRouteRequiresAuth || isNative)) {
    return <LoggedOut />;
  }

  if (showLoggedOut) {
    return <LoggedOut />;
  }

  const newDescriptors: typeof descriptors = {};
  for (let key in descriptors) {
    const descriptor = descriptors[key];
    const requireAuth = descriptor.options.requireAuth ?? false;
    newDescriptors[key] = {
      ...descriptor,
      render() {
        if (requireAuth && !hasSession) {
          return <View />;
        } else {
          return descriptor.render();
        }
      },
    };
  }

  return (
    <NavigationContent>
      <View role="main" style={a.flex_1}>
        <NativeStackView
          {...rest}
          state={state}
          navigation={navigation}
          descriptors={newDescriptors}
        />
      </View>
    </NavigationContent>
  );
}

export const createNativeStackNavigatorWithAuth = createNavigatorFactory<
  StackNavigationState<ParamListBase>,
  NativeStackNavigationOptionsWithAuth,
  NativeStackNavigationEventMap,
  typeof NativeStackNavigator
>(NativeStackNavigator);
