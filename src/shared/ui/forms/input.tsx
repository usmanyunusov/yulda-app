import { colors } from "#/shared/lib/styles";
import { StyleSheet, TextInput } from "react-native";

export function Input() {
  return <TextInput style={[styles.input]} />;
}

const styles = StyleSheet.create({
  input: {
    display: "flex",
    color: colors.black,
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
    gap: 12,
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
});
