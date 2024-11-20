import { type ThemeName } from "#/shared/lib/types";
import React from "react";
import { createThemes } from "../lib/themes";
import { BLUE_HUE, GREEN_HUE, RED_HUE } from "../lib/color-generation";

export function useTheme(theme?: ThemeName) {
  return React.useMemo(() => {
    return createThemes({
      hues: {
        primary: BLUE_HUE,
        negative: RED_HUE,
        positive: GREEN_HUE,
      },
    })["light"];
  }, [theme]);
}
