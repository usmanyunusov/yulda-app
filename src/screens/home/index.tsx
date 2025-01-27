import { useMemo, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

import { orderSearchService } from "#/services/order/order-search";

import { authService } from "#/shared/services/auth";
import { useModalControls } from "#/shared/services/modals";
import { Button, ButtonIcon, ButtonText } from "#/shared/ui/util/button";
import { PlusLarge_Stroke2_Corner0_Rounded as PlusIcon } from "#/shared/ui/icons/plus";
import { atoms as a } from "#/shared/lib/alf";
import { useModel } from "#/shared/lib/composer";
import { Layout } from "#/shared/ui/layout";
import { Menu_Stroke2_Corner0_Rounded as Menu } from "#/shared/ui/icons/menu";

const { OrderSearchModal } = orderSearchService.containers;

export function HomeScreen() {
  const sheetRef = useRef<BottomSheet>(null);

  const { openModal } = useModalControls();
  const { stores, actions } = useModel({
    departure: orderSearchService.outputs.$departure,
    destinations: orderSearchService.outputs.$destinations,
    startAt: orderSearchService.outputs.$startAt,
    places: orderSearchService.outputs.$places,
    setDeparture: orderSearchService.inputs.setDeparture,
    setDestinations: orderSearchService.inputs.setDestinations,
    setStartAt: orderSearchService.inputs.setStartAt,
    isAuthorized: authService.outputs.$isAuthorized,
  });

  const notDeparture = useMemo(() => !stores.departure, [stores.departure]);
  const notStartAt = useMemo(() => !stores.startAt, [stores.startAt]);
  const notDestinations = useMemo(
    () => stores.destinations.length === 0,
    [stores.destinations]
  );

  return (
    <Layout.Screen>
      <View style={[styles.root]}>
        <View style={styles.map}>{/* <MapContainer /> */}</View>
        {stores.isAuthorized && (
          <View style={styles.menuButton}>
            <Button
              label="Открыть меню"
              size="large"
              variant="ghost"
              shape="square"
              onPress={() => {
                openModal({
                  name: "menu-modal",
                });
              }}
            >
              <ButtonIcon
                icon={(props) => (
                  <Menu {...props} style={[props.style, { color: "#000" }]} />
                )}
                size="lg"
              />
            </Button>
          </View>
        )}
        <View style={styles.order} />
        <View style={styles.search}>
          <BottomSheet
            ref={sheetRef}
            snapPoints={[288, "100%"]}
            android_keyboardInputMode="adjustResize"
            keyboardBlurBehavior="restore"
            handleIndicatorStyle={{ backgroundColor: "#fff" }}
            handleStyle={styles.handle}
            backgroundStyle={styles.background}
            enableDynamicSizing={false}
          >
            <OrderSearchModal.Component />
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
                  onChange: actions.setDeparture,
                });
              } else {
                if (notDestinations) {
                  openModal({
                    name: "suggest-modal",
                    placeholder: "Куда поедете?",
                    onChange: (city) => actions.setDestinations([city]),
                  });
                } else {
                  if (notStartAt) {
                    openModal({
                      name: "date-picker-modal",
                      onSubmit: (value) => {
                        actions.setStartAt(value);
                      },
                    });
                  } else {
                    openModal({
                      name: "order-list-modal",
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
                  : "Запланировать поездку"}
              </ButtonText>
              {!notStartAt && (
                <ButtonText
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                  }}
                >
                  {stores.startAt
                    ? format(stores.startAt, "dd MMMM, HH:mm", { locale: ru })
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
      </View>
    </Layout.Screen>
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
    height: 288,
    width: "100%",
  },

  search: {
    position: "absolute",
    height: "100%",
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
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 24,
    gap: 8,
  },
  menuButton: {
    top: 5,
    left: 5,
    position: "absolute",
  },
});
