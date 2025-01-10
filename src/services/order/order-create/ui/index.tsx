import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useForm } from "effector-forms";

import { orderSearchService } from "#/services/order/order-search";

import * as ToggleButton from "#/shared/ui/forms/toggle-button";
import { useModalControls } from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/atoms";
import { useTheme } from "#/shared/hooks";
import { Button, ButtonIcon, ButtonText } from "#/shared/ui/forms/button";
import { PlusSmall_Stroke2_Corner0_Rounded as PlusIcon } from "#/shared/ui/icons/plus";
import { Minus_Stroke2_Corner0_Rounded as MinusIcon } from "#/shared/ui/icons/minus";
import { native } from "#/shared/lib/platform";
import { plural } from "#/shared/lib/string/plural";
import { SelectButton } from "#/shared/ui/select-button";
import { coordinatesEncode } from "#/shared/lib/decoder";
import { useModel } from "#/shared/lib/composer";

import { TABS } from "../consts";
import { apiModel } from "../model";

export function Component() {
  const t = useTheme();
  const { openModal } = useModalControls();

  const { fields } = useForm(apiModel.internals.orderForm);
  const { stores, actions } = useModel({
    // stores
    departure: orderSearchService.outputs.$departure,
    destinations: orderSearchService.outputs.$destinations,
    startAt: orderSearchService.outputs.$startAt,
    collections: orderSearchService.outputs.$collections,
    places: orderSearchService.outputs.$places,

    // actions
    createOrder: apiModel.inputs.createOrder,
    setDeparture: orderSearchService.inputs.setDeparture,
    setDestinations: orderSearchService.inputs.setDestinations,
    setStartAt: orderSearchService.inputs.setStartAt,
  });

  const destinationAddress = useMemo(
    () =>
      stores.destinations.length > 0
        ? stores.destinations.map((city) => city.title).join(" ➔ ")
        : "",
    [stores.destinations]
  );

  const tripType = React.useMemo(() => fields.type.value, [fields.type.value]);
  const seatCount = React.useMemo(
    () => fields.seat_count.value,
    [fields.seat_count.value]
  );

  const setTripType = React.useCallback(
    (value: "driver" | "passenger") => {
      fields.type.set(value);
    },
    [fields.type.set]
  );

  const setSeatCount = React.useCallback(
    (value: number) => {
      fields.seat_count.set(Math.max(1, Math.min(6, value)));
    },
    [fields.seat_count.set]
  );

  const sendSubmit = React.useCallback(async () => {
    if (stores.places.length >= 2) {
      actions.createOrder({
        type: tripType,
        seat_count: seatCount,
        price: 1000,
        car_id: 1,
        start_at: stores.startAt,
        shape: coordinatesEncode(
          stores.collections.features[0].geometry.coordinates
        ),
        points: stores.places.map((place) => ({
          title: place.title,
          point: place.pin,
        })),
      });
    }
  }, [tripType, stores.places, seatCount, stores.startAt, stores.collections]);

  return (
    <BottomSheetView style={[a.flex_shrink, a.gap_sm, a.p_sm]}>
      <View>
        <Text style={[styles.title, a.py_sm]}>
          {tripType === "driver"
            ? "Хотите создать поездку?"
            : "Хотите оставить заявку?"}
        </Text>
      </View>

      <View>
        <ToggleButton.Group
          label={"Кто вы?"}
          values={[tripType]}
          onChange={(values) => {
            const next = values[0] as "driver" | "passenger";
            setTripType(next);
          }}
        >
          {TABS.map((tab) => (
            <ToggleButton.Button
              key={tab.name}
              label={tab.label}
              name={tab.name}
            >
              <ToggleButton.ButtonText>{tab.label}</ToggleButton.ButtonText>
            </ToggleButton.Button>
          ))}
        </ToggleButton.Group>
      </View>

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
              value: stores.departure?.title,
              placeholder: "Откуда поедете?",
              onChange: actions.setDeparture,
            })
          }
        />
        <SelectButton.Divider />
        <SelectButton
          value={destinationAddress}
          placeholder="Куда поедете?"
          onPress={() => {
            if (stores.destinations.length <= 1) {
              openModal({
                name: "suggest-modal",
                value: stores.destinations[0]?.title,
                placeholder: "Куда поедете?",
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

      <View>
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          <View
            style={[
              {
                backgroundColor: "rgb(241, 243, 245)",
                flex: 1,
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
                padding: 12,
                borderRadius: 16,
              },
            ]}
          >
            <Text
              style={[
                a.text_md,
                {
                  color: t.atoms.text_contrast_high.color,
                  textAlign: "center",
                },
                native({
                  paddingTop: 2,
                }),
              ]}
            >
              {seatCount}{" "}
              {plural(
                tripType === "driver"
                  ? ["свободное место", "свободных места", "свободных мест"]
                  : ["пассажир", "пассажира", "пассажиров"],
                seatCount
              )}
            </Text>
          </View>
          <View style={[a.gap_2xs, a.flex_row, { flexBasis: 106 }]}>
            <Button
              label={`Reload conversations`}
              size="small"
              variant="solid"
              color="secondary"
              onPress={() => setSeatCount(seatCount - 1)}
              style={{
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                borderTopLeftRadius: 16,
                borderBottomLeftRadius: 16,
                paddingTop: 18,
                paddingBottom: 18,
                flexBasis: 52,
              }}
            >
              <ButtonIcon icon={MinusIcon} size="lg" />
            </Button>
            <Button
              label={`Reload conversations`}
              size="small"
              variant="solid"
              color="secondary"
              onPress={() => setSeatCount(seatCount + 1)}
              style={{
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                borderTopRightRadius: 16,
                borderBottomRightRadius: 16,
                paddingTop: 18,
                paddingBottom: 18,
                flexBasis: 52,
              }}
            >
              <ButtonIcon icon={PlusIcon} size="lg" />
            </Button>
          </View>
        </View>
      </View>

      <View>
        <Button
          label={`Reload conversations`}
          color="secondary_inverted"
          size="large"
          variant="solid"
          style={{
            paddingTop: 0,
            paddingBottom: 0,
            minHeight: 52,
          }}
          onPress={sendSubmit}
        >
          <ButtonText>Создать</ButtonText>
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

  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },

  scrollContainer: {
    paddingHorizontal: 8,
    marginHorizontal: -8,
    backgroundColor: "transparent",
  },

  button: {
    marginTop: 8,
  },
});
