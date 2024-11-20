import { Animated } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { Data, useDragndrop } from "./context";
import { ReactNode } from "react";

export const DragndropStartPoint = ({
  children,
  data,
}: {
  children: ReactNode;
  data: Data;
}) => {
  const { pos, onDragStart, onDragEnd } = useDragndrop();
  const dragGesture = Gesture.Pan()
    .onStart(() => {
      onDragStart(data);
    })
    .onUpdate((evt) => {
      const { absoluteX, absoluteY } = evt;
      pos.x.setValue(absoluteX);
      pos.y.setValue(absoluteY);
    })
    .onEnd(() => {
      const convert = (value: Animated.Value) => Number(JSON.stringify(value));
      onDragEnd({ x: convert(pos.x), y: convert(pos.y) });
    })
    .runOnJS(true);

  return <GestureDetector gesture={dragGesture}>{children}</GestureDetector>;
};
