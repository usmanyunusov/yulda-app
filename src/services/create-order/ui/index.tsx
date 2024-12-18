import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

import { useRoute } from "#/services/search-order";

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

import { useOrderForm } from "../context";
import { TABS } from "../consts";
import { useOrderCreateMutation } from "#/state/queries/orders";
import { coordinatesEncode } from "#/shared/lib/decoder";

export function Component() {
  const t = useTheme();
  const { openModal } = useModalControls();
  const { orderForm, setOrderForm } = useOrderForm();

  const {
    mutateAsync: createOrder,
    error: apiError,
    data,
  } = useOrderCreateMutation();

  const {
    departure,
    setDeparture,
    destinations,
    setDestinations,
    startAt,
    setStartAt,
    collections,
    places,
  } = useRoute();

  const destinationAddress = useMemo(
    () =>
      destinations.length > 0
        ? destinations.map((city) => city.title).join(" ➔ ")
        : "",
    [destinations]
  );

  const tripType = React.useMemo(() => orderForm.type, [orderForm.type]);
  const seatCount = React.useMemo(
    () => orderForm.seat_count,
    [orderForm.seat_count]
  );

  const setTripType = React.useCallback(
    (value: "driver" | "passenger") => {
      setOrderForm((state) => ({ ...state, type: value }));
    },
    [setOrderForm]
  );

  const setSeatCount = React.useCallback(
    (value: number) => {
      setOrderForm((state) => ({
        ...state,
        seat_count: Math.max(1, Math.min(6, value)),
      }));
    },
    [setOrderForm]
  );

  const sendSubmit = React.useCallback(async () => {
    if (places.length >= 2) {
      await createOrder({
        type: tripType,
        seat_count: seatCount,
        price: 1000,
        car_id: 1,
        start_at: startAt,
        shape: coordinatesEncode(collections.features[0].geometry.coordinates),
        points: places.map((place) => ({
          title: place.title,
          point: place.pin,
        })),
      });
    }
  }, [tripType, places, seatCount, startAt, collections]);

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
          value={departure?.title}
          placeholder="Откуда поедете?"
          onPress={() =>
            openModal({
              name: "suggest-modal",
              value: departure?.title,
              placeholder: "Откуда поедете?",
              onChange: setDeparture,
            })
          }
        />
        <SelectButton.Divider />
        <SelectButton
          value={destinationAddress}
          placeholder="Куда поедете?"
          onPress={() => {
            if (destinations.length <= 1) {
              openModal({
                name: "suggest-modal",
                value: destinations[0]?.title,
                placeholder: "Куда поедете?",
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
              placeholder: "Куда заедете?",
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
