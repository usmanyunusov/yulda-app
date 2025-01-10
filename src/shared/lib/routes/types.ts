import { NavigationState, PartialState } from "@react-navigation/native";

export type CommonNavigatorParams = {
  NotFound: undefined;
};

export type AllNavigatorParams = CommonNavigatorParams & {
  Home: undefined;
  Search: undefined;
};

export type FlatNavigatorParams = CommonNavigatorParams & {
  Home: undefined;
  Search: undefined;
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
