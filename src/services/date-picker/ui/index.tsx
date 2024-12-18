import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useMemo, useState } from "react";
import { UTCDate } from "@date-fns/utc";
import { formatISO } from "date-fns";
import { BottomSheetView, useBottomSheet } from "@gorhom/bottom-sheet";

import * as Toggle from "#/shared/ui/forms/toggle";
import { atoms as a } from "#/shared/lib/atoms";
import { useTheme } from "#/shared/hooks";

import {
  formatDateShortMonth,
  formatISODate,
  formatISODateUTC,
  getNextTwoWeeksDates,
  getThirtyMinuteIntervals,
} from "../lib";
import { Button, ButtonText } from "#/shared/ui/forms/button";

export function Component({
  value = new Date(),
  onSubmit,
}: {
  value?: Date;
  onSubmit: (value: string) => void;
}) {
  const t = useTheme();
  const { close } = useBottomSheet();

  const [startAt, setStartedAt] = useState(formatISODate(value));
  const [startHour, setStartHour] = useState("08:00");

  const days = getNextTwoWeeksDates();
  const hours = useMemo(
    () => getThirtyMinuteIntervals(formatISODate(new Date(startAt))),
    [startAt]
  );

  return (
    <BottomSheetView style={[a.gap_lg]}>
      <View style={[a.p_sm, a.gap_sm]}>
        <View style={[a.p_sm, a.gap_sm, styles.field]}>
          <Toggle.Group
            label="Select how long to mute this word for."
            type="radio"
            values={[startAt]}
            onChange={(values) => {
              setStartedAt(new UTCDate(values[0]).toISOString());
              setStartHour("08:00");
            }}
          >
            <Text
              style={[
                a.pb_xs,
                a.text_sm,
                a.font_bold,
                t.atoms.text_contrast_medium,
              ]}
            >
              Дата поездки
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={[styles.scrollContainer]}
            >
              {days.map(({ iso_date, short }, index, arr) => (
                <View
                  key={iso_date}
                  style={[
                    a.flex_row,
                    a.justify_start,
                    a.align_center,
                    a.gap_sm,
                    index !== 0 && a.ml_xs,
                    index !== arr.length - 1 && a.mr_xs,
                  ]}
                >
                  <Toggle.Item
                    label="Mute this word until you unmute it"
                    name={iso_date}
                    value={short === formatDateShortMonth(startAt)}
                    style={[a.flex_1]}
                  >
                    <TargetToggle>
                      <View
                        style={[a.flex_1, a.flex_row, a.align_center, a.gap_sm]}
                      >
                        <Toggle.Radio />
                        <Toggle.LabelText style={[a.flex_1]}>
                          {index === 0 ? "Сегодня" : short}
                        </Toggle.LabelText>
                      </View>
                    </TargetToggle>
                  </Toggle.Item>
                </View>
              ))}
            </ScrollView>
          </Toggle.Group>

          <Toggle.Group
            label="Select how long to mute this word for."
            type="radio"
            values={[startHour]}
            onChange={(values) => {
              const time = values[0];
              setStartHour(time);
            }}
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={[styles.scrollContainer]}
            >
              {hours.map(({ date, short, hours, minuts }, index, arr) => (
                <View
                  key={`${short}-${index}`}
                  style={[
                    a.flex_row,
                    a.justify_start,
                    a.align_center,
                    a.gap_sm,
                    index !== 0 && a.ml_xs,
                    index !== arr.length - 1 && a.mr_xs,
                  ]}
                >
                  <Toggle.Item
                    label="Mute this word until you unmute it"
                    name={short}
                    style={[a.flex_1]}
                    onChange={() => {
                      const time = new Date(startAt);

                      time.setHours(hours);
                      time.setMinutes(minuts);

                      setStartedAt(formatISODateUTC(formatISO(date)));
                    }}
                  >
                    <TargetToggle>
                      <View
                        style={[a.flex_1, a.flex_row, a.align_center, a.gap_sm]}
                      >
                        <Toggle.Radio />
                        <Toggle.LabelText style={[a.flex_1]}>
                          {short}
                        </Toggle.LabelText>
                      </View>
                    </TargetToggle>
                  </Toggle.Item>
                </View>
              ))}
            </ScrollView>
          </Toggle.Group>
        </View>

        <View>
          <Button
            label={`Reload conversations`}
            color="secondary_inverted"
            size="large"
            variant="solid"
            // disabled
            style={[a.flex_1]}
            onPress={() => {
              onSubmit?.(startAt);
              close();
            }}
          >
            <ButtonText>Готово</ButtonText>
          </Button>
        </View>
      </View>
    </BottomSheetView>
  );
}

function TargetToggle({ children }: React.PropsWithChildren<{}>) {
  const t = useTheme();
  const ctx = Toggle.useItemContext();

  return (
    <View
      style={[
        a.flex_row,
        a.align_center,
        a.justify_between,
        a.gap_xs,
        a.py_sm,
        a.px_sm,
        true && a.px_md,
        a.rounded_sm,
        t.atoms.bg_contrast_25,
        (ctx.hovered || ctx.focused) && t.atoms.bg_contrast_50,
        ctx.selected && [
          {
            backgroundColor: t.palette.primary_50,
          },
        ],
        ctx.disabled && {
          opacity: 0.8,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 8,
    marginHorizontal: -8,
    backgroundColor: "transparent",
  },

  button: {
    marginTop: 8,
  },

  field: {
    backgroundColor: "rgb(241, 243, 245)",
    borderRadius: 16,
    overflow: "hidden",
  },
});
