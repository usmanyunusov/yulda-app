import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { Animated } from "react-native";

export type Data = { color: string };

interface DragndropContextType {
  data?: Data;
  pos: {
    x: Animated.Value;
    y: Animated.Value;
  };
  dropPos?: {
    x: number;
    y: number;
  };
  dragging: boolean;
  onDragStart: (data: Data) => void;
  onDragEnd: (pos: { x: number; y: number }) => void;
}

const Context = createContext<DragndropContextType>({} as DragndropContextType);

export const Provider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<Data>();
  const [dragging, setDragging] = useState(false);
  const [dropPos, setDropPos] = useState<DragndropContextType["dropPos"]>();
  const pos = useRef({
    x: new Animated.Value(0),
    y: new Animated.Value(0),
  }).current;

  const onDragStart = useCallback<DragndropContextType["onDragStart"]>(
    (data) => {
      setData(data);
      setDragging(true);
    },
    []
  );
  const onDragEnd = useCallback<DragndropContextType["onDragEnd"]>((pos) => {
    setDropPos(pos);
    setDragging(false);
  }, []);

  const value = {
    data,
    pos,
    dropPos,
    dragging,
    onDragStart,
    onDragEnd,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export function useDragndrop() {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error("useRoute must be used within a SearchOrderProvider");
  }

  return ctx;
}
