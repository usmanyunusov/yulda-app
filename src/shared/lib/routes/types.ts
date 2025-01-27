import { NavigationState, PartialState } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type CommonNavigatorParams = {
  NotFound: undefined;
};

export type AllNavigatorParams = CommonNavigatorParams & {
  Home: undefined;
  MeCar: undefined;
  Search: { q?: string };
};

export type FlatNavigatorParams = CommonNavigatorParams & {
  Home: undefined;
  MeCar: undefined;
  Search: { q?: string };
};

export type State =
  | NavigationState
  | Omit<PartialState<NavigationState>, "stale">;

export type RouteParams = Record<string, string>;
export type MatchResult = { params: RouteParams };
export type Route = {
  match: (path: string) => MatchResult | undefined;
  build: (params: RouteParams) => string;
};

export type NavigationProp = NativeStackNavigationProp<AllNavigatorParams>;
