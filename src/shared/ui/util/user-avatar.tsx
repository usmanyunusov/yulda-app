import { memo } from "react";
import { Text } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

export const DefaultAvatar = memo(({ size }: { size: number }) => {
  return (
    <Svg
      testID="userAvatarFallback"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="none"
    >
      <Circle cx="12" cy="12" r="12" fill="rgb(241, 243, 245)" />
      <Circle cx="12" cy="9.5" r="3.5" fill="#fff" />
      <Path
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#fff"
        d="M 12.058 22.784 C 9.422 22.784 7.007 21.836 5.137 20.262 C 5.667 17.988 8.534 16.25 11.99 16.25 C 15.494 16.25 18.391 18.036 18.864 20.357 C 17.01 21.874 14.64 22.784 12.058 22.784 Z"
      />
    </Svg>
  );
});

export const UserAvatar = memo(({ size }: { size: number }) => {
  return (
    <Text
      style={{
        width: size,
        height: size,
        textAlignVertical: "top",
        display: "flex",
      }}
    >
      <DefaultAvatar size={size} />
    </Text>
  );
});
