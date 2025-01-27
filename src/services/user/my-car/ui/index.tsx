import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useForm } from "effector-forms";
import { BottomSheetView } from "@gorhom/bottom-sheet";

import {
  ScrollView,
  useModalControls,
  type MyCarModal,
} from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/alf";
import { useModel } from "#/shared/lib/composer";
import { SheetLayout } from "#/shared/ui/sheet-layout";
import { Button, ButtonIcon, ButtonText } from "#/shared/ui/util/button";
import { Block } from "#/shared/ui/blocks";
import { authService } from "#/shared/services/auth";
import { Menu_Stroke2_Corner0_Rounded as Menu } from "#/shared/ui/icons/menu";

import { modelApi } from "../model";

export function Component(props: MyCarModal) {
  const { openModal, closeModal } = useModalControls();

  const { fields, isDirty, submit } = useForm(modelApi.forms.meCarForm);

  const { actions, stores } = useModel({
    start: modelApi.inputs.start,
    stop: modelApi.inputs.stop,
    hasUserCar: authService.outputs.$user.map((i) => !!i?.car_info),
    deleteUserCar: authService.inputs.deleteUserCar,
  });

  useEffect(() => {
    actions.start();
    return () => actions.stop();
  }, []);

  return (
    <SheetLayout.Screen rounded>
      <ScrollView>
        <Block.Group rounded>
          <Block.Item
            onPress={() => {
              openModal({
                name: "cars-modal",
                onChange: (value) => {
                  closeModal();
                  fields.carInfo.onChange(
                    `${value.color} ${value.type} ${value.brand} ${value.model}`
                  );
                },
              });
            }}
          >
            {fields.carInfo.value && (
              <Block.Subtitle>Автомобиль</Block.Subtitle>
            )}
            <Block.Title>
              {fields.carInfo.value || "Выбрать автомобиль"}
            </Block.Title>
          </Block.Item>
          <Block.Divider />
          <Block.Item
            onPress={() => {
              openModal({
                name: "input-modal",
                label: "М 000 ММ или ММ 000",
                value: fields.carNumber.value,
                onChange: fields.carNumber.onChange,
              });
            }}
          >
            {fields.carNumber.value && (
              <Block.Subtitle>Госномер</Block.Subtitle>
            )}
            <Block.Title>
              {fields.carNumber.value || "Добавить госномер"}
            </Block.Title>
          </Block.Item>
        </Block.Group>
        <Block.Delimeter />
        <View style={[styles.button]}>
          <Button
            label={`Reload conversations`}
            color={isDirty ? "primary" : "secondary"}
            size="large"
            variant="solid"
            disabled={!isDirty}
            onPress={() => {
              submit();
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
            <ButtonText>Сохранить</ButtonText>
          </Button>
          {stores.hasUserCar && (
            <Button
              label={`Reload conversations`}
              color={"secondary"}
              size="large"
              variant="solid"
              onPress={() => {
                actions.deleteUserCar();
                closeModal();
              }}
            >
              <ButtonIcon icon={Menu} size="sm" />
            </Button>
          )}
        </View>
      </ScrollView>
    </SheetLayout.Screen>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "white",
    gap: 8,
  },
});
