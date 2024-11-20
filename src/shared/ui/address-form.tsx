import { View } from "react-native";

import { SelectButton } from "#/shared/ui/select-button";
import { useMemo } from "react";

export function AddressForm(props: { addresses: string[] }) {
  const [departure = "", ...destinations] = props.addresses;

  const departureAddress = useMemo(() => departure, [departure]);
  const destinationsAddress = useMemo(
    () => destinations.join(" ➔ "),
    [destinations]
  );

  return (
    <View
      style={{
        borderRadius: 16,
        backgroundColor: "#f1f3f5",
        paddingHorizontal: 12,
      }}
    >
      <SelectButton value={departureAddress} placeholder="Откуда поедете?" />
      <SelectButton value={destinationsAddress} placeholder="Куда поедете?" />
    </View>
  );
}
