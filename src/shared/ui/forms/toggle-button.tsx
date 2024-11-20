import React from "react";
import {
  AccessibilityProps,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import * as Toggle from "#/shared/ui/forms/toggle";
import { useTheme } from "#/shared/hooks";
import { atoms as a } from "#/shared/lib/atoms";
import { native } from "#/shared/lib/platform";

type ItemProps = Omit<Toggle.ItemProps, "style" | "role" | "children"> &
  AccessibilityProps & {
    children: React.ReactElement;
    testID?: string;
  };

export type GroupProps = Omit<Toggle.GroupProps, "style" | "type"> & {
  multiple?: boolean;
};

export function Group({ children, multiple, ...props }: GroupProps) {
  return (
    <Toggle.Group type={multiple ? "checkbox" : "radio"} {...props}>
      <View
        style={[
          a.w_full,
          a.flex_row,
          a.rounded_lg,
          a.overflow_hidden,
          a.p_2xs,
          { backgroundColor: "#f1f3f5" },
        ]}
      >
        {children}
      </View>
    </Toggle.Group>
  );
}

export function Button({ children, ...props }: ItemProps) {
  return (
    <Toggle.Item {...props} style={[a.flex_grow, a.flex_1]}>
      <ButtonInner>{children}</ButtonInner>
    </Toggle.Item>
  );
}

function ButtonInner({ children }: React.PropsWithChildren<{}>) {
  const t = useTheme();
  const state = Toggle.useItemContext();

  const { baseStyles, hoverStyles, activeStyles } = React.useMemo(() => {
    const base: ViewStyle[] = [];
    const hover: ViewStyle[] = [];
    const active: ViewStyle[] = [];

    if (state.selected) {
      active.push(t.atoms.bg, {
        shadowColor: "rgba(0,0,0,0.1)",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowRadius: 5,
      });

      if (state.disabled) {
        active.push(t.atoms.bg);
      }
    }

    if (state.disabled) {
      base.push(t.atoms.bg);
    }

    return {
      baseStyles: base,
      hoverStyles: hover,
      activeStyles: active,
    };
  }, [t, state]);

  return (
    <View
      style={[
        a.flex_grow,
        a.py_md,
        {
          borderRadius: 14,
        },
        native({
          paddingBottom: 10,
        }),
        a.px_md,
        baseStyles,
        activeStyles,
        (state.hovered || state.pressed) && hoverStyles,
      ]}
    >
      {children}
    </View>
  );
}

export function ButtonText({ children }: { children: React.ReactNode }) {
  const t = useTheme();
  const state = Toggle.useItemContext();

  const textStyles = React.useMemo(() => {
    const text: TextStyle[] = [];
    if (state.selected) {
      text.push(t.atoms.text);
    }
    if (state.disabled) {
      text.push({
        opacity: 0.5,
      });
    }
    return text;
  }, [t, state]);

  return (
    <Text
      style={[
        a.text_center,
        a.font_bold,
        t.atoms.text_contrast_low,
        textStyles,
      ]}
    >
      {children}
    </Text>
  );
}
