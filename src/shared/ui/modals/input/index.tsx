import { useEffect, useRef, useState } from "react";
import { BottomSheetView, useBottomSheet } from "@gorhom/bottom-sheet";
import { TextInput } from "react-native-gesture-handler";

import { InputModal as InputModalProps } from "#/shared/services/modals";
import * as TextField from "#/shared/ui/forms/text-field";
import { atoms as a } from "#/shared/lib/alf";
import { Button, ButtonText } from "#/shared/ui/util/button";
import { useEnableKeyboardControllerScreen } from "#/shared/hooks";

export function InputModal(props: InputModalProps) {
  const inputRef = useRef<TextInput | null>(null);
  const { close } = useBottomSheet();
  const [value, setValue] = useState(props.value);

  useEnableKeyboardControllerScreen(true);
  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => {
      inputRef.current?.blur();
    };
  }, [props.value]);

  return (
    <BottomSheetView style={[a.w_full, a.relative, a.flex_1, a.p_sm, a.gap_xs]}>
      <TextField.Root>
        <TextField.Input
          inputRef={inputRef}
          value={value}
          keyboardAppearance="light"
          keyboardType='number-pad'
          onChangeText={(value) => {
            setValue(value);
          }}
          label={props.label}
        />
      </TextField.Root>

      <Button
        label={`Reload conversations`}
        color="primary"
        size="large"
        variant="solid"
        onPress={() => {
          close();
          props.onChange(value);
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
        <ButtonText>Готово</ButtonText>
      </Button>
    </BottomSheetView>
  );
}
