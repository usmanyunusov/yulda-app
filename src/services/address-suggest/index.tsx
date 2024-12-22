import React, { useState } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";
import { useBottomSheet } from "@gorhom/bottom-sheet";
import { useUnit } from "effector-react";

import { SearchInput } from "#/shared/ui/forms/search-input";
import { atoms as a } from "#/shared/lib/atoms";
import { City } from "#/shared/services/api";

import { apiModel } from "./model";

export function Component(props: {
  value?: string;
  placeholder?: string;
  onChange?: (value: City) => void;
}) {
  const { close } = useBottomSheet();

  const searchQuery = useUnit({
    data: apiModel.internals.query.$data,
    refresh: apiModel.internals.query.refresh,
  });

  const inputRef = React.useRef<TextInput | null>(null);

  const [place, setPlace] = useState("");

  React.useEffect(() => {
    setPlace(props.value || "");
  }, [props.value]);

  React.useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  React.useEffect(() => {
    if (!place) return;
    searchQuery.refresh({ query: place });
  }, [place]);

  return (
    <View style={[a.flex_1]}>
      <View style={[a.w_full, a.relative, a.p_sm, a.flex_shrink]}>
        <View style={[a.w_full, a.relative]}>
          <SearchInput
            ref={inputRef}
            value={place}
            onChangeText={setPlace}
            placeholder={props.placeholder || "Введите адрес"}
            onClearText={() => setPlace("")}
          />
        </View>

        <ScrollView style={[a.flex_shrink]}>
          {searchQuery.data &&
            searchQuery.data.map((city, index) => (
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
        </ScrollView>
      </View>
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
      <div
        style={{
          color: "#21201f",
          ...a.text_md,
        }}
      >
        {props.name}
      </div>
      <div style={{ ...a.text_sm, color: "#9e9b98" }}>{props.regionName}</div>
    </Pressable>
  );
}
