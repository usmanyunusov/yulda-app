import { useEffect, useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { orderSearchService } from "#/services/order/order-search";

import { atoms as a } from "#/shared/lib/alf";
import { getNextTwoWeeksDates } from "#/services/date-picker/lib";
import { useModel } from "#/shared/lib/composer";
import { dispetcherApi } from "#/shared/api";
import { useModalControls } from "#/shared/services/modals";
import { UserAvatar } from "#/shared/ui/util/user-avatar";

import { apiModel } from "../model";

export function Component(props: { value: number[][] }) {
  const { actions, stores } = useModel({
    mounted: apiModel.inputs.start,
    orders: apiModel.outputs.$orders,
    places: orderSearchService.outputs.$places,
  });

  const query = useMemo(() => {
    return props.value.map((i) => i.join(",")).join(";");
  }, [props.value]);

  const days = getNextTwoWeeksDates();

  useEffect(() => {
    actions.mounted({ query });
  }, [query]);

  return (
    <View
      style={[
        a.flex_1,
        a.w_full,
        a.relative,
        a.flex_shrink,
        {
          overflow: "hidden",
          borderRadius: 24,
          backgroundColor: "rgb(241, 243, 245)",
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
            borderColor: "rgb(241, 243, 245)",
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
      <ScrollView style={[a.flex_shrink]} showsVerticalScrollIndicator={false}>
        <View style={[a.gap_3xs, a.flex_shrink]}>
          {stores.orders?.list.map((order) => (
            <OrderCard {...order} key={order.id} />
          ))}
        </View>
      </ScrollView>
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
      <View style={[a.flex_row, a.p_lg, a.gap_lg]}>
        <View style={styles.card_top_left}>
          <Text style={styles.card_date}>
            <Text style={styles.card_date_time}>05:30</Text>
            <Text style={styles.card_date_day}>4 ноя</Text>
          </Text>
          <View style={styles.card_cities}>
            {props.points.map((point, index, arr) => (
              <View style={styles.card_cities_item} key={point._id}>
                {arr.length - 1 !== index && (
                  <View style={styles.card_city_lint} />
                )}
                <View style={styles.card_city_point} />
                <Text style={styles.card_city_title}>{point.title}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.card_top_rigth}>
          <Text style={styles.card_price}>
            <Text style={styles.card_price_value}>{props.price} ₽</Text>
          </Text>
        </View>
      </View>
      <View
        style={[
          a.flex_row,
          a.align_center,
          a.p_lg,
          a.pt_0,
          a.flex_row,
          a.gap_lg,
        ]}
      >
        <View
          style={[a.flex_row, a.align_center, styles.card_driver, a.gap_sm]}
        >
          <UserAvatar size={32} />
          <Text>{props.author.first_name}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card_root: {
    backgroundColor: "rgb(255, 255, 255)",
  },
  card_top_left: {
    flexDirection: "row",
    gap: 16,
    flex: 1,
  },
  card_top_rigth: {},
  card_date: {
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
    fontSize: 12,
  },
  card_date_time: {
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 18,
  },
  card_date_day: {},
  card_cities: {
    gap: 16,
    flex: 1,
  },
  card_cities_item: {
    flexDirection: "row",
    gap: 8,
  },
  card_city_lint: {
    left: 5,
    position: "absolute",
    top: 9,
    bottom: -25,
    width: 0,
    borderLeftWidth: 2,
    borderLeftColor: "rgb(92, 90, 87)",
    borderStyle: "dashed",
    backgroundColor: "transparent",
  },
  card_city_point: {
    top: 3,
    width: 12,
    height: 12,
    backgroundColor: "#fff",
    borderColor: "rgb(92, 90, 87)",
    borderWidth: 2,
    borderRadius: 12,
  },
  card_city_title: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: 600,
  },

  card_price: {
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
    fontSize: 20,
  },
  card_price_value: {
    fontSize: 18,
    fontWeight: 700,
  },
  card_bottom: {
    flexDirection: "row",
    gap: 16,
  },

  card_driver: {},
});
