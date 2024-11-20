import { type Insets } from "react-native";

export const HITSLOP_10 = createHitslop(10);
export const HITSLOP_20 = createHitslop(20);
export const HITSLOP_30 = createHitslop(30);

// Hitslop constants
export function createHitslop(size: number): Insets {
  return {
    top: size,
    left: size,
    bottom: size,
    right: size,
  };
}
