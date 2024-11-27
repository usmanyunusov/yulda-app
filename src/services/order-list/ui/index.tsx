import { StyleSheet, Text, View } from "react-native";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { atoms as a } from "#/shared/lib/atoms";

import { useOrdersQuery } from "#/state/queries/orders";
import { useEffect, useMemo } from "react";

export function Component(props: { value: number[][] }) {
  const query = useMemo(() => {
    return props.value;
  }, [props.value]);

  const { data } = useOrdersQuery({ query });

  useEffect(() => {
    console.log(query);
  }, []);

  return (
    <BottomSheetView style={[a.flex_shrink, a.gap_sm, a.p_sm]}>
      {data?.map((order) => (
        <View key={order._id}>
          <Text>{order.points.map((i: any) => i.title).join(", ")}</Text>
        </View>
      ))}
    </BottomSheetView>
  );
}

const styles = StyleSheet.create({});
