import { useCallback, useEffect, useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { Layout } from "#/shared/ui/layout";
import { atoms as a } from "#/shared/lib/alf";
import { carsService } from "#/services/cars";
import { useModel } from "#/shared/lib/composer";

export function MeCarScreen() {
  const { actions, stores } = useModel({
    start: carsService.inputs.start,
    selectBrand: carsService.inputs.selectBrand,
    selectModel: carsService.inputs.selectModel,
    selectColor: carsService.inputs.selectColor,
    selectType: carsService.inputs.selectType,

    brand: carsService.outputs.$brand,
    model: carsService.outputs.$model,
    color: carsService.outputs.$color,
    type: carsService.outputs.$type,
    brands: carsService.outputs.$brands,
    models: carsService.outputs.$models,
    colors: carsService.outputs.$colors,
    types: carsService.outputs.$types,
  });

  useEffect(() => {
    actions.start();
  }, []);

  const list = useMemo(() => {
    if (!stores.brand) {
      return stores.brands?.list.map((i) => ({ id: i.id, name: i.name }));
    } else if (!stores.model) {
      return stores.models?.list.map((i) => ({ id: i.id, name: i.name }));
    } else if (!stores.color) {
      return stores.colors?.list.map((i) => ({ id: i.id, name: i.name }));
    } else {
      return stores.types?.list.map((i) => ({ id: i.id, name: i.name }));
    }
  }, [
    stores.models?.list,
    stores.brands?.list,
    stores.colors?.list,
    stores.types?.list,
    stores.brand,
    stores.model,
    stores.color,
    stores.type,
  ]);

  const handleClick = useCallback(
    (id: string) => {
      if (!stores.brand) {
        actions.selectBrand({ id });
      } else if (!stores.model) {
        actions.selectModel({ id });
      } else if (!stores.color) {
        actions.selectColor({ id });
      } else {
        actions.selectType({ id });
      }
    },
    [stores.brand, stores.model, stores.color, stores.type]
  );

  return (
    <Layout.Screen
      style={{
        backgroundColor: "#fff",
      }}
    >
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText style={[a.text_center]}>
            Марки
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>

      <Layout.Content>
        {list?.map((item) => {
          return (
            <ListItem
              key={item.id}
              onPress={() => {
                handleClick(item.id);
              }}
            >
              <Text style={[a.text_md]}>{item.name}</Text>
            </ListItem>
          );
        })}
        {/* <FlatList
          showsVerticalScrollIndicator={false}
          data={list}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <ListItem
              key={item.id}
              onPress={() => {
                handleClick(item.id);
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
          ItemSeparatorComponent={() => <Divider />}
        /> */}
      </Layout.Content>
    </Layout.Screen>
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
      <View style={[a.justify_center, styles.list_item]}>{props.children}</View>
    </Pressable>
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

const styles = StyleSheet.create({
  root: {
    borderTopStartRadius: 24,
    borderTopEndRadius: 24,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  list_item: {},
});
