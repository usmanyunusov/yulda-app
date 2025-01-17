import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  AnimatedScrollViewProps,
  useAnimatedProps,
} from "react-native-reanimated";

import { atoms as a } from "#/shared/lib/alf";

export type ScreenProps = React.ComponentProps<typeof View> & {
  style?: StyleProp<ViewStyle>;
  noInsetTop?: boolean;
};

export const Screen = React.memo(function Screen({
  style,
  noInsetTop,
  ...props
}: ScreenProps) {
  const { top } = useSafeAreaInsets();
  return (
    <>
      <View
        style={[
          a.util_screen_outer,
          { paddingTop: noInsetTop ? 0 : top },
          style,
        ]}
        {...props}
      />
    </>
  );
});

export type ContentProps = AnimatedScrollViewProps & {
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

/**
 * Default scroll view for simple pages
 */
export const Content = React.memo(function Content({
  children,
  style,
  contentContainerStyle,
  ...props
}: ContentProps) {
  const animatedProps = useAnimatedProps(() => {
    return {
      scrollIndicatorInsets: {
        bottom: 0,
        top: 0,
        right: 0,
      },
    } satisfies AnimatedScrollViewProps;
  });

  return (
    <Animated.ScrollView
      id="content"
      automaticallyAdjustsScrollIndicatorInsets={false}
      // sets the scroll inset to the height of the footer
      animatedProps={animatedProps}
      style={[scrollViewStyles.common, style]}
      contentContainerStyle={[
        scrollViewStyles.contentContainer,
        contentContainerStyle,
      ]}
      {...props}
    >
      {children}
    </Animated.ScrollView>
  );
});

const scrollViewStyles = StyleSheet.create({
  common: {
    width: "100%",
  },
  contentContainer: {
    paddingBottom: 100,
  },
});
