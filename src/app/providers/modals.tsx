import { Fragment, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomSheet from "@gorhom/bottom-sheet";

import * as SuggestModal from "#/services/address-suggest";
import * as DestinationsFormModal from "#/services/destinations-form";
import * as DatePickerModal from "#/services/date-picker";
import { menuService } from "#/services/menu";
import { orderCreateService } from "#/services/order/order-create";
import { orderSearchService } from "#/services/order/order-search";

import {
  DEFAULT_SNAPPOINTS,
  type Modal,
  useModalControls,
  useModals,
} from "#/shared/services/modals";

import { createCustomBackdrop } from "#/shared/lib/bottom-sheet-custom-backdrop";
import { orderDetailsService } from "#/services/order/order-details";

const { MenuModal } = menuService.containers;
const { OrderCreateModal } = orderCreateService.containers;
const { OrderSearchModal, OrderSearchListModal } =
  orderSearchService.containers;
const { OrderDetailsModal } = orderDetailsService.containers;

export function ModalsContainer() {
  const { activeModals } = useModals();
  return activeModals.map((modal) => <Item key={modal.name} {...modal} />);
}

function Item(props: Modal) {
  const sheetRef = useRef<BottomSheet>(null);

  const { isModalActive, activeModals } = useModals();
  const { closeModal } = useModalControls();

  let snapPoints: (string | number)[] = DEFAULT_SNAPPOINTS;
  let dynamicSizing = true;
  let element;
  if (props.name === "order-modal") {
    snapPoints = [288, ...DEFAULT_SNAPPOINTS];
    element = <OrderSearchModal.Component />;
  } else if (props.name === "suggest-modal") {
    dynamicSizing = false;
    element = <SuggestModal.Component {...props} />;
  } else if (props.name === "create-order-modal") {
    snapPoints = [];
    element = <OrderCreateModal.Component />;
  } else if (props.name === "destinations-form-modal") {
    snapPoints = [];
    element = <DestinationsFormModal.Component />;
  } else if (props.name === "date-picker-modal") {
    snapPoints = [];
    element = <DatePickerModal.Component {...props} />;
  } else if (props.name === "menu-modal") {
    element = <MenuModal.Component {...props} />;
  } else if (props.name === "order-details-modal") {
    dynamicSizing = false;
    element = <OrderDetailsModal.Component {...props} />;
  } else if (props.name === "order-list-modal") {
    dynamicSizing = false;
    element = <OrderSearchListModal.Component {...props} />;
  } else {
    return null;
  }

  if (snapPoints[0] === "fullscreen") {
    return (
      <SafeAreaView style={[styles.fullscreenContainer]}>
        {element}
      </SafeAreaView>
    );
  }

  const Container = activeModals ? Fragment : Fragment;

  return (
    <Container>
      <BottomSheet
        ref={sheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose
        index={isModalActive ? 0 : -1}
        android_keyboardInputMode="adjustResize"
        keyboardBlurBehavior="restore"
        enableDynamicSizing={dynamicSizing}
        backdropComponent={createCustomBackdrop(() =>
          sheetRef.current?.close()
        )}
        handleIndicatorStyle={styles.indicator}
        handleStyle={[styles.handle]}
        backgroundStyle={[styles.background]}
        onClose={closeModal}
      >
        {element}
      </BottomSheet>
    </Container>
  );
}

const styles = StyleSheet.create({
  handle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  indicator: {
    backgroundColor: "#fff",
  },
  background: {
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#76746f33",
    shadowRadius: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 24,
    shadowOffset: {
      width: 0,
      height: -4,
    },
  },
  fullscreenContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
