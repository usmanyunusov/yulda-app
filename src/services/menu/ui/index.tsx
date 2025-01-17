import { BottomSheetView } from "@gorhom/bottom-sheet";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { UserAvatar } from "#/shared/ui/util/user-avatar";
import { MenuModal, useModalControls } from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/alf";
import { authService } from "#/shared/services/auth";
import { useModel } from "#/shared/lib/composer";
import { appVersion } from "#/shared/lib/app-info";

export function Component(_: MenuModal) {
  const { closeAllModals } = useModalControls();

  const { actions } = useModel({
    logout: authService.inputs.logout,
  });

  const hadleLogout = () => {
    actions.logout();
    closeAllModals();
  };

  return (
    <BottomSheetView style={[styles.root]}>
      <View style={[styles.group, styles.user]}>
        <User />
      </View>
      <Delimeter />
      <View style={[styles.group]}>
        <ListItem>Мои адреса</ListItem>
        <Divider />
        <ListItem>Мои поездки</ListItem>
        <Divider />
        <ListItem>Мой автомобиль</ListItem>
      </View>
      <Delimeter />
      <View style={[styles.group]}>
        <ListItem>Служба поддержки</ListItem>
      </View>
      <Delimeter />
      <View style={[styles.group, styles.footer]}>
        <ListItem onPress={hadleLogout}>Выйти из профиля</ListItem>
        <About />
      </View>
    </BottomSheetView>
  );
}

function ListItem(
  props: React.PropsWithChildren<{
    onPress?: () => void;
  }>
) {
  return (
    <Pressable style={[styles.max_wide_group_items]} onPress={props.onPress}>
      <View style={[a.justify_center, styles.list_item]}>
        <Text style={styles.text}>{props.children}</Text>
      </View>
    </Pressable>
  );
}

function User() {
  const { stores } = useModel({
    user: authService.outputs.$user,
  });

  return (
    <View style={[a.flex_col, a.align_center, a.gap_xs]}>
      <Text style={[a.flex, a.justify_center]}>
        <UserAvatar size={72} />
      </Text>
      <View style={[a.flex_col, a.align_center]}>
        <Text style={styles.text}>{stores.user?.name}</Text>
        <Text style={styles.small_text}>{stores.user?.email}</Text>
      </View>
    </View>
  );
}

function About() {
  return (
    <View style={[a.flex, a.flex_col, a.justify_center]}>
      <Text style={styles.small_text}>Yulda — сервис поиска попутчиков.</Text>
      <Text style={styles.small_text}>Версия {appVersion}</Text>
    </View>
  );
}

function Divider() {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: "#F5F4F2",
      }}
    />
  );
}

function Delimeter() {
  return (
    <View
      style={{
        height: 4,
        backgroundColor: "#F5F4F2",
      }}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    borderTopStartRadius: 24,
    borderTopEndRadius: 24,
    overflow: "hidden",
    backgroundColor: "#F5F4F2",
  },
  group: {
    backgroundColor: "#fff",
    borderRadius: 24,
    flexShrink: 0,
    paddingHorizontal: 16,
  },
  user: {
    paddingVertical: 16,
  },
  max_wide_group_items: {
    marginHorizontal: -16,
  },
  list_item: {
    minHeight: 56,
    paddingHorizontal: 16,
  },
  footer: {
    paddingBottom: 40,
    borderBottomStartRadius: 0,
    borderBottomEndRadius: 0,
  },
  text: {
    fontSize: 16,
  },
  small_text: {
    fontSize: 12,
  },
});
