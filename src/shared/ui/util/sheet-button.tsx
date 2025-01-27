import { StyleSheet, View } from "react-native";

export function SheetButton(props: React.PropsWithChildren<{}>) {
  return <View style={styles.button}>{props.children}</View>;
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "white",
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
    gap: 8,
  },
});
