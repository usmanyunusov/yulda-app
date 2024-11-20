import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

import { atoms as a } from "#/shared/lib/atoms";
import { PlusLarge_Stroke2_Corner0_Rounded as PlusIcon } from "#/shared/ui/icons/plus";
import { useTheme } from "#/shared/hooks";

export function SelectButton(props: {
  value?: string;
  placeholder?: string;
  onPress?: () => void;
  onPlusPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();

  return (
    <Pressable onPress={props.onPress} style={[styles.root, props.style]}>
      <Text style={[styles.text, !props.value && styles.placeholder]}>
        {props.value || props.placeholder}
      </Text>

      {props.onPlusPress && props.value ? (
        <Pressable style={[a.justify_center]} onPress={props.onPlusPress}>
          <PlusIcon fill={t.palette.contrast_500} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    ...a.inset_0,
    paddingVertical: 16,
    flexDirection: "row",
    paddingLeft: 24,
    paddingRight: 12,
    borderRadius: 12,
  },

  text: {
    fontSize: 16,
    flexGrow: 1,
  },

  placeholder: {
    color: "hsl(211, 20%, 53%)",
  },
});

SelectButton.Divider = () => (
  <View
    style={{
      height: 1,
      backgroundColor: "rgb(212, 219, 226)",
      marginLeft: 24,
      marginRight: 12,
    }}
  />
);
