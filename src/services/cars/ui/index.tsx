import { useCallback, useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheetFlatList, useBottomSheet } from "@gorhom/bottom-sheet";

import { CarsModal } from "#/shared/services/modals";
import { atoms as a } from "#/shared/lib/alf";
import { useModel } from "#/shared/lib/composer";

import { SearchInput } from "#/shared/ui/forms/search-input";
import { SheetLayout } from "#/shared/ui/sheet-layout";
import { Block } from "#/shared/ui/blocks";

import { apiModel } from "../model";
import { SafeAreaView } from "react-native-safe-area-context";

export function Component(props: CarsModal) {
  const { actions, stores } = useModel({
    start: apiModel.inputs.start,
    reset: apiModel.inputs.reset,
    goBack: apiModel.inputs.goBack,
    selectItem: apiModel.inputs.selectItem,

    car: apiModel.outputs.$car,
    list: apiModel.outputs.$list,
    placeholder: apiModel.outputs.$placeholder,
    title: apiModel.outputs.$title,
  });

  useEffect(() => {
    if (stores.car.length === 4) {
      const [brand, model, type, color] = stores.car;

      props.onChange({
        brand: brand.name,
        brand_id: brand.id,
        model: model.name,
        model_id: model.id,
        color: color.name,
        color_id: color.id,
        type: type.name,
        type_id: type.id,
      });
    }
  }, [stores.car.length]);

  useEffect(() => {
    actions.start();

    return () => actions.reset();
  }, []);

  const handleSelect = useCallback((item: { id: string; name: string }) => {
    actions.selectItem(item);
  }, []);

  return (
    <SafeAreaView>
      <SheetLayout.Screen style={{ backgroundColor: "#fff" }}>
        <SheetLayout.Header.Outer>
          {stores.car.length > 0 ? (
            <SheetLayout.Header.BackButton
              onPress={() => {
                actions.goBack();
              }}
            />
          ) : (
            <SheetLayout.Header.Slot />
          )}
          <SheetLayout.Header.Content>
            <SheetLayout.Header.TitleText style={[a.text_center]}>
              {stores.title}
            </SheetLayout.Header.TitleText>
          </SheetLayout.Header.Content>
          <SheetLayout.Header.Slot />
        </SheetLayout.Header.Outer>

        <View style={[a.p_sm, a.flex_row, a.gap_sm]}>
          <View style={{ flex: 1 }}>
            <SearchInput
              value={""}
              // onChangeText={setPlace}
              placeholder={stores.placeholder}
              // onClearText={() => setPlace("")}
              style={{
                flex: 1,
              }}
            />
          </View>
        </View>

        <BottomSheetFlatList
          showsVerticalScrollIndicator={false}
          data={stores.list}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <ListItem
              key={item.id}
              onPress={() => {
                handleSelect(item);
              }}
            >
              <Text style={[a.text_md]}>{item.name}</Text>
            </ListItem>
          )}
          refreshing={false}
          contentContainerStyle={[
            {
              backgroundColor: "#F5F4F2",
            },
          ]}
          ItemSeparatorComponent={() => <Block.Divider />}
        />
      </SheetLayout.Screen>
    </SafeAreaView>
  );
}

function ListItem(
  props: React.PropsWithChildren<{
    onPress?: () => void;
  }>
) {
  return (
    <Pressable
      onPress={props.onPress}
      style={{
        backgroundColor: "#fff",
        paddingHorizontal: 24,
        paddingVertical: 16,
      }}
    >
      <View style={[a.justify_center]}>{props.children}</View>
    </Pressable>
  );
}
