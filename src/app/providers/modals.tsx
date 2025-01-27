import { Fragment, useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomSheet, {
  BottomSheetFooter,
  BottomSheetFooterProps,
} from "@gorhom/bottom-sheet";
import Animated, {
  LayoutAnimationConfig,
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";

import * as SuggestModal from "#/services/address-suggest";
import * as DestinationsFormModal from "#/services/destinations-form";
import * as DatePickerModal from "#/services/date-picker";
import { menuService } from "#/services/menu";
import { orderCreateService } from "#/services/order/order-create";
import { orderSearchService } from "#/services/order/order-search";
import { orderDetailsService } from "#/services/order/order-details";
import { myCarService } from "#/services/user/my-car";
import { carsService } from "#/services/cars";

import {
  DEFAULT_SNAPPOINTS,
  type Modal,
  useModalControls,
  useModals,
} from "#/shared/services/modals";
import { createCustomBackdrop } from "#/shared/lib/bottom-sheet-custom-backdrop";
import { native } from "#/shared/lib/alf";
import { InputModal } from "#/shared/ui/modals/input";

const { MenuModal } = menuService.containers;
const { OrderCreateModal } = orderCreateService.containers;
const { OrderSearchModal, OrderSearchListModal } =
  orderSearchService.containers;
const { OrderDetailsModal } = orderDetailsService.containers;
const { MyCarModal } = myCarService.containers;
const { CarsModal } = carsService.containers;

export function ModalsContainer() {
  const { activeModals } = useModals();
  return activeModals.map((modal, index) => (
    <Item key={index + modal.name} {...modal} />
  ));
}

function Item(props: Modal) {
  const sheetRef = useRef<BottomSheet>(null);

  const { isModalActive, activeModals } = useModals();
  const { closeModal } = useModalControls();

  const onClose = () => {
    sheetRef.current?.close();
  };

  let snapPoints: (string | number)[] = DEFAULT_SNAPPOINTS;
  let dynamicSizing = true;
  let element;
  let footer = null;
  let handle = undefined;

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
    dynamicSizing = false;
    snapPoints = [...DEFAULT_SNAPPOINTS, "100%"];
    element = <MenuModal.Component {...props} />;
  } else if (props.name === "order-details-modal") {
    snapPoints = [];
    element = <OrderDetailsModal.Component {...props} />;
  } else if (props.name === "order-list-modal") {
    dynamicSizing = false;
    snapPoints = ["100%"];
    element = <OrderSearchListModal.Component {...props} />;
  } else if (props.name === "my-car-modal") {
    snapPoints = [];
    element = <MyCarModal.Component {...props} />;
  } else if (props.name === "cars-modal") {
    handle = null;
    dynamicSizing = false;
    snapPoints = ["100%"];
    element = <CarsModal.Component {...props} />;
  } else if (props.name === "input-modal") {
    snapPoints = [];
    element = <InputModal {...props} />;
  } else {
    return null;
  }

  if (snapPoints[0] === "fullscreen") {
    return (
      <LayoutAnimationConfig>
        <SafeAreaView style={[styles.fullscreenContainer]}>
          <Animated.View
            key={props.name}
            entering={native(SlideInDown)}
            exiting={native(SlideOutDown)}
            style={[styles.fullscreenContainer]}
          >
            {element}
          </Animated.View>
        </SafeAreaView>
      </LayoutAnimationConfig>
    );
  }

  const Container = activeModals ? Fragment : Fragment;

  return (
    <Container>
      <BottomSheet
        ref={sheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose
        topInset={handle !== null ? 24 : 0}
        index={isModalActive ? 0 : -1}
        android_keyboardInputMode="adjustResize"
        keyboardBlurBehavior="restore"
        enableDynamicSizing={dynamicSizing}
        backdropComponent={
          isModalActive ? createCustomBackdrop(onClose) : undefined
        }
        handleIndicatorStyle={styles.indicator}
        handleComponent={handle}
        handleStyle={[styles.handle]}
        backgroundStyle={[styles.background]}
        onClose={() => {
          closeModal();
          props.onClose?.();
        }}
        footerComponent={(props) => <Footer {...props}>{footer}</Footer>}
        children={element}
      />
    </Container>
  );
}

function Footer(props: React.PropsWithChildren<BottomSheetFooterProps>) {
  return (
    <BottomSheetFooter
      animatedFooterPosition={props.animatedFooterPosition}
      style={styles.footerContainer}
    >
      {props.children}
    </BottomSheetFooter>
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
    shadowColor: "#76746f33",
    shadowRadius: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 24,
    backgroundColor: "rgba(255, 255, 255, 1)",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    elevation: 24,
  },
  fullscreenContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  footerContainer: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "white",
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
    gap: 8,
  },
});
