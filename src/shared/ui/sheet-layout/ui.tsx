import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { atoms as a } from "#/shared/lib/alf";

export * as Header from "./header";

export type ScreenProps = React.ComponentProps<typeof View> & {
  style?: StyleProp<ViewStyle>;
  rounded?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function Screen(props: ScreenProps) {
  return (
    <View
      {...props}
      style={[styles.root, props.rounded && styles.topRadius, props.style]}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: "hidden",
    backgroundColor: "#F5F4F2",
  },
  topRadius: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
});
