import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import { atoms as a } from "#/shared/lib/alf";
import { type OrderDetailsModal } from "#/shared/services/modals";
import { Button, ButtonText } from "#/shared/ui/util/button";
import { useModel } from "#/shared/lib/composer";
import { apiModel } from "../model";

export function Component(props: OrderDetailsModal) {
  const { actions } = useModel({
    start: apiModel.inputs.start,
  });

  useEffect(() => {
    actions.start({ id: props.orderId });
  }, [props.orderId]);

  return (
    <View style={[a.flex_1, a.w_full, a.relative, a.flex_shrink, styles.root]}>
      <BottomSheetScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.group]}>
          <ListItem>
            <Text style={styles.text}>Вторник, 14 января</Text>
          </ListItem>
          <Divider />
          <ListItem>
            <Text style={styles.text}>Уфа</Text>
            <Text style={styles.small_text}>
              Башкортостан, городской округ Уфа, Уфа
            </Text>
          </ListItem>
          <Divider />
          <ListItem>
            <Text style={styles.text}>Сибай</Text>
            <Text style={styles.small_text}>
              Башкортостан, городской округ Сибай, Сибай
            </Text>
          </ListItem>
        </View>

        <Delimeter />

        <View style={[styles.group]}>
          <ListItem>
            <Text style={[styles.small_text]}>Выезд</Text>
            <Text style={styles.text}>10:00 – 12:00</Text>
          </ListItem>
          <Divider />
          <ListItem>
            <Text style={[styles.small_text]}>Стоимость</Text>
            <Text style={styles.text}>1000 ₽</Text>
          </ListItem>
          <Divider />
          <ListItem>
            <Text style={[styles.small_text]}>Количество свободных мест</Text>
            <Text style={styles.text}>2 из 3</Text>
          </ListItem>
        </View>

        <Delimeter />

        <View style={[styles.group]}>
          <ListItem>
            <Text style={[styles.small_text]}>Пассажиры</Text>
            <Text style={styles.text}>Нет пассажиров</Text>
          </ListItem>
        </View>

        <Delimeter />

        <View
          style={[
            styles.group,
            {
              borderBottomStartRadius: 0,
              borderBottomEndRadius: 0,
              paddingBottom: 76,
            },
          ]}
        >
          <ListItem>
            <Text style={[styles.small_text]}>Водитель</Text>
            <Text style={styles.text}>Усман</Text>
          </ListItem>
          <Divider />
          <ListItem>
            <Text style={[styles.small_text]}>Автомобиль</Text>
            <Text style={styles.text}>Фиолетовый Toyota Esquire, 2016</Text>
          </ListItem>
        </View>
      </BottomSheetScrollView>

      <ButtonView />
    </View>
  );
}

function ListItem(
  props: React.PropsWithChildren<{
    onPress?: () => void;
  }>
) {
  return (
    <Pressable style={[styles.max_wide_group_items]} onPress={props.onPress}>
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

function ButtonView() {
  return (
    <View style={[styles.button]}>
      <Button
        label={`Reload conversations`}
        color="negative"
        size="large"
        variant="solid"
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
          <ButtonText>Забранировать место</ButtonText>
        </View>
      </Button>
    </View>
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
    flexShrink: 0,
    paddingHorizontal: 16,
    borderRadius: 24,
  },

  max_wide_group_items: {
    marginHorizontal: -16,
  },

  text: {
    fontSize: 16,
    color: "#21201F",
  },

  small_text: {
    fontSize: 12,
    color: "#9E9B98",
  },

  list_item: {
    minHeight: 60,
    paddingHorizontal: 16,
  },

  group_title: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: 700,
    color: "#777",
    paddingHorizontal: 16,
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
});
