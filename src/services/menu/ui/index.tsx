import { StyleSheet, Text, View } from "react-native";

import { UserAvatar } from "#/shared/ui/util/user-avatar";
import {
  MenuModal,
  ScrollView,
  useModalControls,
} from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/alf";
import { authService } from "#/shared/services/auth";
import { useModel } from "#/shared/lib/composer";
import { appVersion } from "#/shared/lib/app-info";
import { SheetLayout } from "#/shared/ui/sheet-layout";
import { Block } from "#/shared/ui/blocks";
import * as ToggleButton from "#/shared/ui/forms/toggle-button";

export const TABS = [
  {
    label: "Я пассажир",
    name: "passenger",
  },
  {
    label: "Я водитель",
    name: "driver",
  },
];

export function Component(_: MenuModal) {
  const { closeAllModals, openModal, closeModal } = useModalControls();

  const { actions, stores } = useModel({
    user: authService.outputs.$user,
    isDriver: authService.outputs.$isDriver,
    logout: authService.inputs.logout,
    toggleUserIsDriver: authService.inputs.toggleUserIsDriver,
  });

  const handleLogout = () => {
    actions.logout();
    closeAllModals();
  };

  return (
    <SheetLayout.Screen rounded>
      <ScrollView>
        <Block.Group rounded style={styles.user}>
          <View style={[a.align_center, a.gap_lg]}>
            <View style={[a.align_center, a.gap_xs]}>
              <Text style={[a.flex, a.justify_center]}>
                <UserAvatar size={72} />
              </Text>
              <View>
                <Block.Title style={[a.text_center]}>
                  {stores.user?.name}
                </Block.Title>
                <Block.Subtitle style={[a.text_center]}>
                  {stores.user?.email}
                </Block.Subtitle>
              </View>
            </View>

            <ToggleButton.Group
              label={"Кто вы?"}
              values={[stores.isDriver ? "driver" : "passenger"]}
              onChange={(values) => {
                actions.toggleUserIsDriver({
                  type: values[0] as "passenger" | "driver",
                });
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
        </Block.Group>
        <Block.Delimeter />
        <Block.Group rounded>
          <Block.Item>
            <Block.Title>Мои адреса</Block.Title>
          </Block.Item>
          <Block.Divider />
          <Block.Item>
            <Block.Title>Мои поездки</Block.Title>
          </Block.Item>
          <Block.Divider />
          {stores.isDriver && (
            <Block.Item
              onPress={() => {
                openModal({
                  name: "my-car-modal",
                });
              }}
            >
              <Block.Subtitle>Автомобиль</Block.Subtitle>
              <Block.Title>
                {stores.user?.car_info || "Добавить автомобиль"}
              </Block.Title>
            </Block.Item>
          )}
        </Block.Group>
        <Block.Delimeter />
        <Block.Group rounded>
          <Block.Item>
            <Block.Title>Чат-поддержки</Block.Title>
          </Block.Item>
        </Block.Group>
        <Block.Delimeter />
        <Block.Group rounded style={styles.footer}>
          <Block.Item onPress={handleLogout}>
            <Block.Title>Выйти из профиля</Block.Title>
          </Block.Item>
          <Block.Item>
            <Block.Subtitle>Yulda — сервис поиска попутчиков.</Block.Subtitle>
            <Block.Subtitle>Версия {appVersion}</Block.Subtitle>
          </Block.Item>
        </Block.Group>
      </ScrollView>
    </SheetLayout.Screen>
  );
}

const styles = StyleSheet.create({
  user: {
    paddingVertical: 16,
  },

  footer: {
    paddingBottom: 40,
    borderBottomStartRadius: 0,
    borderBottomEndRadius: 0,
  },
});
