import React from "react";

export type Order = {
  type: "driver" | "passenger";
  car_id: number;
  price: number;
  seat_count: number;
  start_at: string;
  departure_address: string;
  destination_address: string;
  departure_point: {
    lat: number | null;
    lng: number | null;
  };
  destination_point: {
    lat: number | null;
    lng: number | null;
  };
};

const Context = React.createContext<{
  orderForm: Order;
  setOrderForm: React.Dispatch<React.SetStateAction<Order>>;
  sendOrderForm: () => void;
} | null>(null);

export function Provider({ children }: { children: React.ReactNode }) {
  const [orderForm, setOrderForm] = React.useState<Order>({
    type: "driver",
    car_id: 1,
    price: 800,
    seat_count: 1,
    start_at: "",
    departure_address: "",
    departure_point: { lat: null, lng: null },
    destination_address: "",
    destination_point: { lat: null, lng: null },
  });

  const sendOrderForm = () => {
    console.log("orderForm", orderForm);
  };

  const value = React.useMemo(
    () => ({ orderForm, setOrderForm, sendOrderForm }),
    [orderForm, setOrderForm, sendOrderForm]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useOrderForm() {
  const ctx = React.useContext(Context);
  if (!ctx) {
    throw new Error("useFromState must be used within a SearchFormProvider");
  }

  return {
    orderForm: ctx.orderForm,
    setOrderForm: ctx.setOrderForm,
    sendOrderForm: ctx.sendOrderForm,
  };
}
