import { StyleSheet, View } from "react-native";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { useMemo } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

import { atoms as a } from "#/shared/lib/atoms";
import { useModalControls } from "#/shared/services/modals";
import { colors } from "#/shared/lib/styles";
import { SelectButton } from "#/shared/ui/select-button";

import { useModel } from "#/shared/lib/composer";
import { api as model } from "../model";

export function Component() {
  const { stores, actions } = useModel({
    departure: model.outputs.$departure,
    destinations: model.outputs.$destinations,
    startAt: model.outputs.$startAt,
    setDeparture: model.inputs.setDeparture,
    setDestinations: model.inputs.setDestinations,
    setShape: model.inputs.setShape,
    setStartAt: model.inputs.setStartAt,
    setCollections: model.inputs.setCollections,
  });

  const { openModal } = useModalControls();

  const toAddress = useMemo(
    () =>
      stores.destinations.length > 0
        ? stores.destinations.map((city) => city.title).join(" ➔ ")
        : "",
    [stores.destinations]
  );

  return (
    <View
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
          value={stores.departure?.title}
          placeholder="Откуда поедете?"
          onPress={() =>
            openModal({
              name: "suggest-modal",
              placeholder: "Откуда поедете?",
              value: stores.departure?.title,
              onChange: actions.setDeparture,
            })
          }
        />
        <SelectButton.Divider />
        <SelectButton
          value={toAddress}
          placeholder="Куда поедете?"
          onPress={() => {
            if (stores.destinations.length <= 1) {
              openModal({
                name: "suggest-modal",
                placeholder: "Куда поедете?",
                value: stores.destinations[0]?.title,
                onChange: (city) => {
                  actions.setDestinations([city]);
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
              placeholder: "Куда заедете?",
              onChange: (city) => {
                actions.setDestinations([city, ...stores.destinations]);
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
            stores.startAt
              ? format(stores.startAt, "dd MMMM, HH:mm", { locale: ru })
              : ""
          }
          placeholder="Когда поедете?"
          onPress={() =>
            openModal({
              name: "date-picker-modal",
              onSubmit: (value) => {
                actions.setStartAt(value);
              },
            })
          }
        />
      </View>
    </View>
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
