import React, { useRef } from "react";
import { TextInput, View } from "react-native";

import { isNative } from "#/shared/lib/detection";
import { atoms as a } from "#/shared/lib/atoms";
import * as TextField from "#/shared/ui/forms/text-field";
import { useTheme } from "#/shared/hooks";
import { HITSLOP_10 } from "#/shared/lib/constants";
import { Button, ButtonIcon } from "./button";
import { TimesLarge_Stroke2_Corner0_Rounded as X } from "#/shared/ui/icons/times";
import { mergeRefs } from "#/shared/lib/merge-refs";

export type SearchInputProps = Omit<TextField.InputProps, "label"> & {
  label?: TextField.InputProps["label"];
  /**
   * Called when the user presses the (X) button
   */
  onClearText?: () => void;
};

export const SearchInput = React.forwardRef<TextInput, SearchInputProps>(
  function SearchInput(
    { value, placeholder, label, onClearText, ...rest },
    ref
  ) {
    const t = useTheme();
    const showClear = value && value.length > 0;
    const searchRef = useRef<TextInput | null>(null);
    const refs = mergeRefs([searchRef, ref].filter(Boolean));

    return (
      <View style={[a.w_full, a.relative]}>
        <TextField.Root>
          {/* <TextField.Icon icon={MagnifyingGlassIcon} /> */}
          <TextField.Input
            inputRef={refs}
            label={label || "Search"}
            value={value}
            placeholder={placeholder || "Search"}
            returnKeyType="search"
            keyboardAppearance={t.scheme}
            selectTextOnFocus={isNative}
            autoFocus={false}
            accessibilityRole="search"
            autoCorrect={false}
            autoComplete="off"
            autoCapitalize="none"
            style={[
              showClear
                ? {
                    paddingRight: 24,
                  }
                : {},
            ]}
            {...rest}
          />
        </TextField.Root>

        {showClear && !rest.readOnly ? (
          <View
            style={[
              a.absolute,
              a.z_20,
              a.my_auto,
              a.inset_0,
              a.justify_center,
              a.pr_sm,
              { left: "auto" },
            ]}
          >
            <Button
              onPress={() => {
                onClearText?.();
                searchRef.current?.focus();
              }}
              label="Clear search query"
              hitSlop={HITSLOP_10}
              size="tiny"
              shape="round"
              variant="ghost"
              color="secondary"
            >
              <ButtonIcon icon={X} size="xs" />
            </Button>
          </View>
        ) : null}
      </View>
    );
  }
);
