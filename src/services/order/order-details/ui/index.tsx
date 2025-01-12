import { StyleSheet, Text, View } from "react-native";

import { atoms as a } from "#/shared/lib/alf";
import { type OrderDetailsModal } from "#/shared/services/modals";

export function Component(props: OrderDetailsModal) {
  return (
    <View style={[a.flex_1, a.w_full, a.relative, a.flex_shrink, styles.root]}>
      <Text>adasd {props.orderId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: "hidden",
    borderRadius: 24,
    backgroundColor: "rgb(241, 243, 245)",
  },
});
