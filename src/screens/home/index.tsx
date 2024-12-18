import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import {
  Component as SearchOrderModal,
  useRoute,
} from "#/services/search-order";
import { DEFAULT_SNAPPOINTS, useModalControls } from "#/shared/services/modals";

import { ModalsContainer } from "#/app/providers/modals";
import { MapContainer } from "#/services/map";
import { Outlet as PortalOutlet } from "#/shared/ui/portal";
import { Button, ButtonIcon, ButtonText } from "#/shared/ui/forms/button";
import { PlusLarge_Stroke2_Corner0_Rounded as PlusIcon } from "#/shared/ui/icons/plus";
import { atoms as a } from "#/shared/lib/atoms";

export function HomeScreen() {
  const { openModal } = useModalControls();
  const {
    destinations,
    departure,
    setDeparture,
    setDestinations,
    setStartAt,
    startAt,
    places,
  } = useRoute();

  const notDeparture = useMemo(() => !departure, [departure]);
  const notStartAt = useMemo(() => !startAt, [startAt]);
  const notDestinations = useMemo(
    () => destinations.length === 0,
    [destinations]
  );

  return (
    <View style={[styles.root]}>
      <View style={styles.map}>
        <MapContainer />
      </View>
      <View style={styles.order}>
        <BottomSheet
          snapPoints={[288, ...DEFAULT_SNAPPOINTS]}
          android_keyboardInputMode="adjustResize"
          keyboardBlurBehavior="restore"
          handleIndicatorStyle={{ backgroundColor: "#fff" }}
          handleStyle={[styles.handle]}
          backgroundStyle={[styles.background]}
          enableDynamicSizing={false}
        >
          <SearchOrderModal />
        </BottomSheet>
      </View>

      <View style={styles.button}>
        <Button
          label={`Reload conversations`}
          color={notStartAt ? "secondary_inverted" : "negative"}
          size="large"
          variant="solid"
          onPress={() => {
            if (notDeparture) {
              openModal({
                name: "suggest-modal",
                placeholder: "Откуда поедете?",
                onChange: setDeparture,
              });
            } else {
              if (notDestinations) {
                openModal({
                  name: "suggest-modal",
                  placeholder: "Куда поедете?",
                  onChange: (city) => setDestinations(() => [city]),
                });
              } else {
                if (notStartAt) {
                  openModal({
                    name: "date-picker-modal",
                    onSubmit: (value) => {
                      setStartAt(value);
                    },
                  });
                } else {
                  openModal({
                    name: "order-list-modal",
                    value: places.map((i) => i.pin),
                  });
                }
              }
            }
          }}
          style={[
            a.flex_1,
            a.flex_col,
            {
              minHeight: 52,
              paddingBottom: 0,
              paddingTop: 0,
            },
          ]}
        >
          <View style={[a.gap_xs]}>
            <ButtonText>
              {notDeparture
                ? "Выберите точку отправления"
                : notDestinations
                ? "Выберите точку назначения"
                : notStartAt
                ? "Выберите дату и время"
                : "Запланировать поезду"}
            </ButtonText>
            {!notStartAt && (
              <ButtonText
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                }}
              >
                {startAt
                  ? format(startAt, "dd MMMM, HH:mm", { locale: ru })
                  : ""}
              </ButtonText>
            )}
          </View>
        </Button>

        <Button
          label={`Reload conversations`}
          color="secondary"
          size="large"
          variant="solid"
          onPress={() => {
            openModal({
              name: "create-order-modal",
            });
          }}
          style={{
            paddingTop: 0,
            paddingBottom: 0,
          }}
        >
          <ButtonIcon icon={PlusIcon} size="lg" />
        </Button>
      </View>

      <ModalsContainer />
      <PortalOutlet />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    height: "100%",
    width: "100%",
    maxWidth: 600,
    marginHorizontal: "auto",
    overflow: "hidden",
  },

  map: {
    flexGrow: 1,
    position: "relative",
    marginBottom: -48,
  },

  order: {
    position: "static",
    height: 288,
    width: "100%",
  },

  handle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  background: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#76746f33",
    shadowRadius: 20,
    marginTop: 24,
    shadowOffset: {
      width: 0,
      height: -4,
    },
  },

  button: {
    position: "absolute",
    flexDirection: "row",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "white",
    shadowColor: "hsla(40, 3%, 45%, 0.1)",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowRadius: 20,
    gap: 8,
  },
});
