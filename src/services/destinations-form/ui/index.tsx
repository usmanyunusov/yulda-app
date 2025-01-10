import { BottomSheetView, useBottomSheet } from "@gorhom/bottom-sheet";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useModalControls } from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/atoms";
import { Button, ButtonIcon, ButtonText } from "#/shared/ui/forms/button";
import { TimesLarge_Stroke2_Corner0_Rounded as X } from "#/shared/ui/icons/times";
import { useTheme } from "#/shared/hooks";
import { web } from "#/shared/lib/platform";
import { useModel } from "#/shared/lib/composer";
import { orderSearchService } from "#/services/order/order-search";

export function Component() {
  const t = useTheme();

  const { stores, actions } = useModel({
    departure: orderSearchService.outputs.$departure,
    destinations: orderSearchService.outputs.$destinations,
    startAt: orderSearchService.outputs.$startAt,
    places: orderSearchService.outputs.$places,
    setDeparture: orderSearchService.inputs.setDeparture,
    setDestinations: orderSearchService.inputs.setDestinations,
    setStartAt: orderSearchService.inputs.setStartAt,
  });
  const { openModal } = useModalControls();
  const { close } = useBottomSheet();

  return (
    <BottomSheetView style={[a.gap_sm, a.p_sm]}>
      <View>
        <Text style={[styles.title, a.py_sm]}>Остановки</Text>
      </View>
      <View style={[a.gap_sm]}>
        {stores.destinations.map((city, index) => (
          <Pressable
            key={city.title}
            style={[
              a.flex_row,
              a.justify_between,
              a.py_md,
              a.px_lg,
              a.rounded_md,
              a.gap_md,
              t.atoms.bg_contrast_25,
            ]}
            onPress={() => {
              openModal({
                name: "suggest-modal",
                value: city.title,
                onChange: (city) => {
                  const value = stores.destinations;
                  value[index] = city;

                  actions.setDestinations([...value]);
                },
              });
            }}
          >
            <View style={[a.align_center, a.justify_center]}>
              <Text>{index + 1}</Text>
            </View>

            <View style={[a.flex_1]}>
              <Text
                style={[
                  a.flex,
                  a.align_center,
                  a.flex_1,
                  a.font_bold,
                  web({
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                  }),
                ]}
              >
                {city.title}
              </Text>
            </View>

            <Button
              label="Delete"
              size="tiny"
              shape="round"
              variant="outline"
              color="secondary"
              style={[a.ml_sm]}
              onPress={() => {
                const value = stores.destinations;
                value.splice(index, 1);

                actions.setDestinations([...value]);

                if (stores.destinations.length === 0) {
                  close();
                }
              }}
            >
              <ButtonIcon icon={X} size="xs" />
            </Button>

            {/* <Pressable
              onPress={() => {
                setDestinations((state) => {
                  state.splice(index, 1);
                  return [...state];
                });

                if (destinations.length === 0) {
                  close();
                }
              }}
              style={[
                a.align_center,
                a.justify_center,
                {
                  width: 56,
                },
              ]}
            >
              <Text>✕</Text>
            </Pressable> */}
          </Pressable>
        ))}
      </View>

      <View style={[a.pt_lg]}>
        <Button
          label={`Reload conversations`}
          color="secondary_inverted"
          size="large"
          variant="solid"
          style={{
            flex: 1,
          }}
          onPress={() => {
            openModal({
              name: "suggest-modal",
              onChange: (city) => {
                actions.setDestinations([city, ...stores.destinations]);
              },
            });
          }}
        >
          <ButtonText>Добавить заезд</ButtonText>
        </Button>
      </View>
    </BottomSheetView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});
