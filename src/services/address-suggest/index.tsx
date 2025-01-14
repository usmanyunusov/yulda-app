import React, { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useBottomSheet, BottomSheetScrollView } from "@gorhom/bottom-sheet";

import { SearchInput } from "#/shared/ui/forms/search-input";
import { atoms as a } from "#/shared/lib/alf";
import { type ICity } from "#/shared/api/dispetcher";
import { useModel } from "#/shared/lib/composer";

import { apiModel } from "./model";

export function Component(props: {
  value?: string;
  placeholder?: string;
  onChange?: (value: ICity) => void;
}) {
  const { close } = useBottomSheet();

  const { actions, stores } = useModel({
    data: apiModel.internals.query.$data,
    refresh: apiModel.internals.query.refresh,
    reset: apiModel.internals.query.reset,
  });

  const inputRef = React.useRef<TextInput | null>(null);
  const [place, setPlace] = useState("");

  React.useEffect(() => {
    setPlace(props.value || "");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => {
      inputRef.current?.blur();
      actions.reset();
    };
  }, [props.value]);

  React.useEffect(() => {
    if (!place) return;
    actions.refresh({ query: place });
  }, [place]);

  return (
    <View style={[a.w_full, a.relative, a.flex_1, a.p_sm]}>
      <View style={[a.w_full, a.relative]}>
        <SearchInput
          ref={inputRef}
          value={place}
          onChangeText={setPlace}
          placeholder={props.placeholder ?? "Введите адрес"}
          onClearText={() => setPlace("")}
        />
      </View>

      <BottomSheetScrollView
        style={[a.flex_1]}
        showsVerticalScrollIndicator={false}
      >
        {stores.data &&
          stores.data.map((city, index) => (
            <Item
              key={`${index}_${city.title}`}
              name={city.title}
              regionName={city.address}
              onPress={() => {
                props.onChange?.(city);
                close();
              }}
            />
          ))}
      </BottomSheetScrollView>
    </View>
  );
}

function Item(props: {
  name: string;
  regionName: string;
  onPress: () => void;
}) {
  const [state, setState] = React.useState({
    pressed: false,
    hovered: false,
    focused: false,
  });

  const onHoverIn = React.useCallback(
    (e: MouseEvent) => {
      setState((s) => ({
        ...s,
        hovered: true,
      }));
    },
    [setState]
  );

  const onHoverOut = React.useCallback(
    (e: MouseEvent) => {
      setState((s) => ({
        ...s,
        hovered: false,
      }));
    },
    [setState]
  );

  return (
    <Pressable
      style={[
        a.p_lg,
        {
          position: "relative",
          cursor: "pointer",
        },
        ...(state.hovered || state.pressed
          ? [{ backgroundColor: "#32394226" }]
          : []),
      ]}
      onPress={props.onPress}
    >
      <Text
        style={{
          color: "#21201f",
          ...a.text_md,
        }}
      >
        {props.name}
      </Text>
      <Text style={{ ...a.text_sm, color: "#9e9b98" }}>{props.regionName}</Text>
    </Pressable>
  );
}
