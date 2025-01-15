import { Pressable, StyleSheet, Text, View } from "react-native";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";

import { atoms as a } from "#/shared/lib/alf";
import { getNextTwoWeeksDates } from "#/services/date-picker/lib";
import { useModel } from "#/shared/lib/composer";
import { dispetcherApi } from "#/shared/api";
import {
  type OrderListModal,
  useModalControls,
} from "#/shared/services/modals";
import { UserAvatar } from "#/shared/ui/util/user-avatar";

import { api } from "../model";
import { ScrollView } from "react-native-gesture-handler";

export function Component(_: OrderListModal) {
  const { stores } = useModel({
    orders: api.outputs.$orders,
    places: api.outputs.$places,
  });

  const days = getNextTwoWeeksDates();

  return (
    <View
      style={[
        a.flex_1,
        a.w_full,
        a.relative,
        a.flex_shrink,
        a.overflow_hidden,
        {
          borderTopStartRadius: 24,
          borderTopEndRadius: 24,
          backgroundColor: "#F5F4F2",
        },
      ]}
    >
      <View
        style={[
          a.p_lg,
          a.pb_sm,
          a.gap_lg,
          {
            borderBottomWidth: 1,
            borderColor: "#F5F4F2",
            backgroundColor: "rgb(255, 255, 255)",
          },
        ]}
      >
        <View>
          <Text
            style={[
              a.text_center,
              {
                fontSize: 16,
                color: "rgb(11, 15, 20)",
              },
            ]}
          >
            {[stores.places[0], stores.places[stores.places.length - 1]]
              .map((i) => i.title)
              .join(" — ")}
          </Text>
          <Text
            style={[
              a.text_center,
              {
                fontSize: 12,
                color: "rgb(11, 15, 20)",
              },
            ]}
          >
            Пятница, 17 ноября
          </Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{
            marginHorizontal: -16,
            paddingHorizontal: 16,
          }}
        >
          <View style={[a.flex_row, a.gap_sm]}>
            {days.map(({ iso_date, day, weekName }, index) => (
              <View key={iso_date} style={[a.align_center, a.gap_xs]}>
                <Text
                  style={{
                    fontSize: 12,
                    color: "rgb(66, 87, 108)",
                  }}
                >
                  {weekName}
                </Text>
                <View
                  style={[
                    a.flex_row,
                    a.justify_center,
                    a.align_start,
                    a.p_xs,
                    {
                      backgroundColor:
                        index === 0 ? "rgb(16, 131, 254)" : "transparent",
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color:
                        index === 0 ? "rgb(255, 255, 255)" : "rgb(66, 87, 108)",
                    }}
                  >
                    {day}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      <BottomSheetFlatList
        showsVerticalScrollIndicator={false}
        data={stores.orders?.list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <OrderCard {...item} key={item.id} />}
        refreshing={false}
        contentContainerStyle={[
          {
            backgroundColor: "#F5F4F2",
          },
        ]}
        ItemSeparatorComponent={Delimeter}
      />
    </View>
  );
}

function OrderCard(props: dispetcherApi.IOrderItem) {
  const { openModal } = useModalControls();

  return (
    <Pressable
      style={[styles.card_root]}
      onPress={() => {
        openModal({
          name: "order-details-modal",
          orderId: props.id,
        });
      }}
    >
      <View style={[a.flex_row, a.p_lg, a.pb_md, a.gap_sm]}>
        <View style={styles.top_left}>
          <Text style={[a.text_left, styles.trip_title]}>
            {props.points[0].title}
          </Text>
          <Text style={[a.text_left, styles.trip_address]}>
            Башкортостан, городской округ Уфа, Уфа
          </Text>
        </View>

        <View style={styles.top_rigth}>
          <Text style={[a.text_right, styles.trip_title]}>
            {props.points[props.points.length - 1].title}
          </Text>
          <Text style={[a.text_right, styles.trip_address]}>
            Башкортостан, городской округ Сибай, Сибай
          </Text>
        </View>
      </View>

      <View
        style={[
          a.flex_row,
          a.align_center,
          a.pb_sm,
          a.mx_lg,
          styles.trip_middle,
        ]}
      >
        <View style={[a.align_start]}>
          <Text style={[styles.trip_time]}>10:00 – 12:00</Text>
          <Text style={[styles.trip_date]}>4 ноября</Text>
        </View>
        <View style={[a.ml_auto]}>
          <Text
            style={[
              a.text_right,
              styles.trip_status,
              styles.trip_status_pending,
            ]}
          >
            {props.seat_count} место свободно
          </Text>
        </View>
      </View>

      <View
        style={[
          a.flex_row,
          a.align_center,
          a.justify_between,
          a.p_lg,
          a.flex_row,
          a.gap_lg,
        ]}
      >
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          <UserAvatar size={32} />
          <View>
            <Text style={styles.trip_user}>{props.author.first_name}</Text>
            <Text style={styles.trip_auto}>Toyota Prius, 2009</Text>
          </View>
        </View>
        <View style={[a.flex_row, a.align_end]}>
          <Text style={[a.text_right, styles.trip_price]}>{props.price} ₽</Text>
        </View>
      </View>
    </Pressable>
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
  card_root: {
    backgroundColor: "#fff",
  },

  top_left: {
    flex: 1,
  },

  top_rigth: {
    flex: 1,
  },

  top_center: {
    flex: 0.5,
  },

  trip_title: {
    fontSize: 16,
    fontWeight: 500,
    color: "#21201F",
  },

  trip_address: {
    fontSize: 12,
    fontWeight: 400,
    color: "#9E9B98",
  },

  trip_time: {
    fontSize: 14,
    fontWeight: 400,
    color: "#21201F",
  },

  trip_date: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: 400,
    color: "#9E9B98",
  },

  trip_user: {
    fontSize: 14,
    fontWeight: 400,
    color: "#21201F",
  },

  trip_auto: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: 400,
    color: "#9E9B98",
  },

  trip_price: {
    fontSize: 24,
    fontWeight: 500,
    color: "#21201F",
  },

  trip_status: {
    fontSize: 12,
    fontWeight: 700,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 9999,
  },

  trip_status_pending: {
    backgroundColor: "#9E9B98",
    color: "#fff",
  },

  trip_middle: {
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderColor: "#F5F4F2",
  },
});
