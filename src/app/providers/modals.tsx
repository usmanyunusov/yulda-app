import React, { Fragment, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomSheet from "@gorhom/bottom-sheet";

import * as SearchOrderModal from "#/services/search-order";
import * as SuggestModal from "#/services/address-suggest";
import * as CreateOrderModal from "#/services/create-order";
import * as DestinationsFormModal from "#/services/destinations-form";
import * as DatePickerModal from "#/services/date-picker";
import * as OrderListModal from "#/services/order-list";

import {
  DEFAULT_SNAPPOINTS,
  type Modal,
  useModalControls,
  useModals,
} from "#/shared/services/modals";

import { createCustomBackdrop } from "#/shared/lib/bottom-sheet-custom-backdrop";

const HANDLE_HEIGHT = 24;

export function ModalsContainer() {
  const { activeModals } = useModals();
  const activeModal = activeModals[activeModals.length - 1];
  const Container = activeModal ? Fragment : Fragment;

  return (
    <Container>
      {activeModals.map((modal) => (
        <Item key={modal.name} {...modal} />
      ))}
    </Container>
  );
}

function Item(props: Modal) {
  const sheetRef = useRef<BottomSheet>(null);
  const { closeModal } = useModalControls();

  let snapPoints: (string | number)[] = DEFAULT_SNAPPOINTS;
  let dynamicSizing = true;
  let element;
  if (props.name === "order-modal") {
    snapPoints = [288, ...DEFAULT_SNAPPOINTS];
    element = () => <SearchOrderModal.Component />;
  } else if (props.name === "suggest-modal") {
    dynamicSizing = false;
    element = () => <SuggestModal.Component {...props} />;
  } else if (props.name === "create-order-modal") {
    snapPoints = [];
    element = () => <CreateOrderModal.Component />;
  } else if (props.name === "destinations-form-modal") {
    snapPoints = [];
    element = () => <DestinationsFormModal.Component />;
  } else if (props.name === "date-picker-modal") {
    snapPoints = [];
    element = () => <DatePickerModal.Component {...props} />;
  } else if (props.name === "order-list-modal") {
    dynamicSizing = false;
    snapPoints = ["fullscreen"];
    element = () => <OrderListModal.Component {...props} />;
  } else {
    return null;
  }

  if (snapPoints[0] === "fullscreen") {
    return (
      <SafeAreaView style={[styles.fullscreenContainer]}>
        {element()}
      </SafeAreaView>
    );
  }

  return (
    <BottomSheet
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      android_keyboardInputMode="adjustResize"
      keyboardBlurBehavior="restore"
      enableDynamicSizing={dynamicSizing}
      backdropComponent={createCustomBackdrop(() => sheetRef.current?.close())}
      handleIndicatorStyle={{ backgroundColor: "#fff" }}
      handleStyle={[styles.handle]}
      backgroundStyle={[styles.background]}
      containerHeight={0}
      onClose={closeModal}
    >
      {element()}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  handle: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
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
