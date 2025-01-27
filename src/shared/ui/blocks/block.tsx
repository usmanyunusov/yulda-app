import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import { atoms as a } from "#/shared/lib/alf";

export function Group(
  props: React.PropsWithChildren<{
    rounded?: boolean;
    style?: StyleProp<ViewStyle>;
  }>
) {
  return (
    <View
      style={[styles.group, props.rounded && styles.group_rounded, props.style]}
    >
      {props.children}
    </View>
  );
}

export function Item(
  props: React.PropsWithChildren<{
    onPress?: () => void;
    style?: StyleProp<ViewStyle>;
  }>
) {
  return (
    <Pressable
      style={[styles.max_wide_group_items, props.style]}
      onPress={props.onPress}
    >
      <View style={[a.justify_center, styles.list_item]}>{props.children}</View>
    </Pressable>
  );
}

export function Subtitle(
  props: React.PropsWithChildren<{
    style?: StyleProp<TextStyle>;
  }>
) {
  return <Text style={[styles.small_text, props.style]}>{props.children}</Text>;
}

export function Title(
  props: React.PropsWithChildren<{
    style?: StyleProp<TextStyle>;
    placeholder?: boolean;
  }>
) {
  return (
    <Text
      style={[
        styles.text,
        props.placeholder && styles.placeholder,
        props.style,
      ]}
    >
      {props.children}
    </Text>
  );
}

export function Divider() {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: "#F5F4F2",
      }}
    />
  );
}

export function Slot() {
  return <View style={[a.flex_1]} />;
}

export function Delimeter() {
  return (
    <View
      style={{
        height: 4,
        backgroundColor: "#F5F4F2",
      }}
    />
  );
}

const styles = StyleSheet.create({
  group: {
    backgroundColor: "#fff",
    flexShrink: 0,
    paddingHorizontal: 16,
  },

  group_rounded: {
    borderRadius: 24,
  },

  max_wide_group_items: {
    marginHorizontal: -16,
  },

  text: {
    fontSize: 16,
    color: "#21201F",
  },

  placeholder: {
    fontSize: 16,
    color: "#9E9B98",
  },

  small_text: {
    fontSize: 12,
    color: "#9E9B98",
  },

  list_item: {
    minHeight: 60,
    paddingHorizontal: 16,
  },
});
