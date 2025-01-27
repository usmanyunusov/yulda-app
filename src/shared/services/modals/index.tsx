import React from "react";
import { ICity } from "#/shared/api/dispetcher";
import { useNonReactiveCallback } from "#/shared/hooks";

export interface CommonModalProps {
  onClose?: () => void;
}

export interface OrderModal extends CommonModalProps {
  name: "order-modal";
}

export interface EmptyModal extends CommonModalProps {
  name: "empty-modal";
}

export interface SuggestModal extends CommonModalProps {
  name: "suggest-modal";
  value?: string;
  placeholder?: string;
  onChange?: (value: ICity) => void;
}

export interface CreateOrderModal extends CommonModalProps {
  name: "create-order-modal";
}

export interface DestinationsFormModal extends CommonModalProps {
  name: "destinations-form-modal";
}

export interface DatePickerModal extends CommonModalProps {
  name: "date-picker-modal";
  onSubmit: (value: string) => void;
  value?: Date;
}

export interface OrderDetailsModal extends CommonModalProps {
  name: "order-details-modal";
  orderId: string;
}

export interface OrderListModal extends CommonModalProps {
  name: "order-list-modal";
}

export interface MyCarModal extends CommonModalProps {
  name: "my-car-modal";
}

export interface CarsModal extends CommonModalProps {
  name: "cars-modal";
  onChange: (props: {
    brand: string;
    brand_id: string;
    model: string;
    model_id: string;
    color: string;
    color_id: string;
    type: string;
    type_id: string;
  }) => void;
  onClose?: () => void;
}

export interface InputModal extends CommonModalProps {
  name: "input-modal";
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export interface MenuModal extends CommonModalProps {
  name: "menu-modal";
}

export type Modal =
  | OrderModal
  | SuggestModal
  | CreateOrderModal
  | DestinationsFormModal
  | OrderListModal
  | DatePickerModal
  | OrderDetailsModal
  | MenuModal
  | MyCarModal
  | CarsModal
  | InputModal
  | EmptyModal;

const ModalContext = React.createContext<{
  isModalActive: boolean;
  activeModals: Modal[];
}>({
  isModalActive: false,
  activeModals: [],
});

const ModalControlContext = React.createContext<{
  openModal: (modal: Modal) => void;
  closeModal: () => boolean;
  closeAllModals: () => boolean;
}>({
  openModal: () => {},
  closeModal: () => false,
  closeAllModals: () => false,
});

export const DEFAULT_SNAPPOINTS = ["90%"];
export * from "./util";

export function Provider({ children }: React.PropsWithChildren<{}>) {
  const [activeModals, setActiveModals] = React.useState<Modal[]>([]);

  const openModal = useNonReactiveCallback((modal: Modal) => {
    setActiveModals((modals) => [...modals, modal]);
  });

  const closeModal = useNonReactiveCallback(() => {
    let wasActive = activeModals.length > 0;
    setActiveModals((modals) => {
      return modals.slice(0, -1);
    });
    return wasActive;
  });

  const closeAllModals = useNonReactiveCallback(() => {
    let wasActive = activeModals.length > 0;
    setActiveModals([]);
    return wasActive;
  });

  const state = React.useMemo(
    () => ({
      isModalActive: activeModals.length > 0,
      activeModals,
    }),
    [activeModals]
  );

  const methods = React.useMemo(
    () => ({
      openModal,
      closeModal,
      closeAllModals,
    }),
    [openModal, closeModal, closeAllModals]
  );

  return (
    <ModalContext.Provider value={state}>
      <ModalControlContext.Provider value={methods}>
        {children}
      </ModalControlContext.Provider>
    </ModalContext.Provider>
  );
}

export function useModals() {
  return React.useContext(ModalContext);
}

export function useModalControls() {
  return React.useContext(ModalControlContext);
}
