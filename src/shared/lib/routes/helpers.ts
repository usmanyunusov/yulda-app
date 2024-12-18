import { RouteParams } from "./types";

type ExistingState = {
  name: string;
  params?: RouteParams;
};
export function buildStateObject(
  stack: string,
  route: string,
  params: RouteParams,
  state: ExistingState[] = []
) {
  if (stack === "Flat") {
    return {
      routes: [{ name: route, params }],
    };
  }
  return {
    routes: [
      {
        name: stack,
        state: {
          routes: [...state, { name: route, params }],
        },
      },
    ],
  };
}
