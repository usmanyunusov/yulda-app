import { StyleSheet, View } from "react-native";

import { atoms as a } from "#/shared/lib/atoms";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { useModalControls } from "#/shared/services/modals";

import { useRoute } from "../context";
import { colors } from "#/shared/lib/styles";
import { useMemo } from "react";
import { ru } from "date-fns/locale";
import { format } from "date-fns";
import { SelectButton } from "#/shared/ui/select-button";

Component.snapPoints = [288, window.innerHeight - 78];

export function Component() {
  const {
    departure,
    setDeparture,
    destinations,
    setDestinations,
    setStartAt,
    startAt,
  } = useRoute();
  const { openModal } = useModalControls();

  const toAddress = useMemo(
    () =>
      destinations.length > 0
        ? destinations.map((city) => city.title).join(" ➔ ")
        : "",
    [destinations]
  );

  return (
    <BottomSheetView
      style={[
        styles.option_city,
        a.gap_sm,
        a.flex_grow,
        a.flex_shrink,
        { flexBasis: 228 },
      ]}
    >
      <View
        style={{
          borderRadius: 16,
          backgroundColor: "#f1f3f5",
          padding: 4,
        }}
      >
        <SelectButton
          value={departure?.title}
          placeholder="Откуда поедете?"
          onPress={() =>
            openModal({
              name: "suggest-modal",
              value: departure?.title,
              onChange: setDeparture,
            })
          }
        />
        <SelectButton.Divider />
        <SelectButton
          value={toAddress}
          placeholder="Куда поедете?"
          onPress={() => {
            if (destinations.length <= 1) {
              openModal({
                name: "suggest-modal",
                value: destinations[0]?.title,
                onChange: (city) => {
                  setDestinations(() => [city]);
                },
              });
            } else {
              openModal({
                name: "destinations-form-modal",
              });
            }
          }}
          onPlusPress={() =>
            openModal({
              name: "suggest-modal",
              onChange: (city) => {
                setDestinations((state) => [city, ...state]);
              },
            })
          }
        />
      </View>

      <View
        style={{
          borderRadius: 16,
          backgroundColor: "#f1f3f5",
          padding: 4,
        }}
      >
        <SelectButton
          value={
            startAt ? format(startAt, "dd MMMM, HH:mm", { locale: ru }) : ""
          }
          placeholder="Когда поедете?"
          onPress={() =>
            openModal({
              name: "date-picker-modal",
              onSubmit: (value) => {
                setStartAt(value);
              },
            })
          }
        />
      </View>
    </BottomSheetView>
  );
}

const styles = StyleSheet.create({
  option_city: {
    position: "static",
    width: "100%",
    padding: 8,
  },

  address: {
    ...a.inset_0,
    borderColor: "transparent",
    borderBottomWidth: 1,
    paddingVertical: 16,
    flexDirection: "row",
    marginLeft: 24,
    marginRight: 4,
  },

  text: {
    fontSize: 16,
    flexGrow: 1,
    color: "hsl(211, 20%, 53%)",
  },

  plus_btn: {
    color: colors.black,
  },
});
