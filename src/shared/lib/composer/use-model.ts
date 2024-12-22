import { type Effect, type EventCallable, is, type Store } from "effector";
import { useUnit } from "effector-react";

type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y
  ? 1
  : 2
  ? true
  : false;

type FilterByType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

type Stores<Shape> = Pick<Shape, FilterByType<Shape, Store<any>>>;
type Actions<Shape> = Omit<Shape, keyof Stores<Shape>>;

export function useModel<
  Shape extends Record<
    string,
    EventCallable<any> | Effect<any, any, any> | Store<any>
  >
>(shape: Shape, opts?: { forceScope?: boolean }) {
  const stores = {} as Stores<Shape>;
  const actions = {} as Actions<Shape>;

  for (const [key, value] of Object.entries(shape)) {
    if (is.store(value)) {
      stores[key] = value;
    } else {
      actions[key] = value;
    }
  }

  return {
    stores: useUnit(stores, opts) as {
      [Key in keyof Stores<Shape>]: Shape[Key] extends Store<infer V>
        ? V
        : never;
    },
    actions: useUnit(actions, opts) as {
      [Key in keyof Actions<Shape>]: Shape[Key] extends EventCallable<infer T>
        ? Equal<T, void> extends true
          ? () => void
          : (payload: T) => T
        : Shape[Key] extends Effect<infer P, infer D, any>
        ? Equal<P, void> extends true
          ? () => Promise<D>
          : (payload: P) => Promise<D>
        : never;
    },
  };
}
