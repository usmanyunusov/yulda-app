import React, { memo, useCallback, useMemo } from "react";
import {
  Platform,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from "react-native";
import { useLinkProps } from "@react-navigation/native";
import { sanitizeUrl } from "@braintree/sanitize-url";

import {
  DebouncedNavigationProp,
  useNavigationDeduped,
  useOpenLink,
} from "#/shared/hooks";
import {
  convertBskyAppUrlIfNeeded,
  linkRequiresWarning,
} from "#/shared/lib/string/url-helpers";
import { isWeb } from "#/shared/lib/detection";
import { useModalControls } from "#/shared/services/modals";
import { router } from "#/shared/lib/routes";
import { Text } from "#/shared/lib/text/Text";

const EXEMPT_PATHS = ["/robots.txt", "/security.txt", "/.well-known/"];

export const TextLink = memo(function TextLink({
  testID,
  // type = "md",
  style,
  href,
  text,
  numberOfLines,
  lineHeight,
  dataSet,
  title,
  onPress,
  onBeforePress,
  disableMismatchWarning,
  navigationAction,
  anchorNoUnderline,
  ...orgProps
}: {
  testID?: string;
  // type?: TypographyVariant;
  style?: StyleProp<TextStyle>;
  href: string;
  text: string | JSX.Element | React.ReactNode;
  numberOfLines?: number;
  lineHeight?: number;
  dataSet?: any;
  title?: string;
  disableMismatchWarning?: boolean;
  navigationAction?: "push" | "replace" | "navigate";
  anchorNoUnderline?: boolean;
  onBeforePress?: () => void;
} & TextProps) {
  const { ...props } = useLinkProps({ to: sanitizeUrl(href) });
  const navigation = useNavigationDeduped();
  const { openModal, closeModal } = useModalControls();
  const openLink = useOpenLink();

  if (!disableMismatchWarning && typeof text !== "string") {
    console.error("Unable to detect mismatching label");
  }

  if (anchorNoUnderline) {
    dataSet = dataSet ?? {};
    dataSet.noUnderline = 1;
  }

  props.onPress = useCallback(
    (e?: Event) => {
      const requiresWarning =
        !disableMismatchWarning &&
        linkRequiresWarning(href, typeof text === "string" ? text : "");
      if (requiresWarning) {
        e?.preventDefault?.();
        // openModal({
        //   name: "link-warning",
        //   text: typeof text === "string" ? text : "",
        //   href,
        // });
      }
      if (
        isWeb &&
        href !== "#" &&
        e != null &&
        isModifiedEvent(e as React.MouseEvent)
      ) {
        // Let the browser handle opening in new tab etc.
        return;
      }
      onBeforePress?.();
      if (onPress) {
        e?.preventDefault?.();
        // @ts-ignore function signature differs by platform -prf
        return onPress();
      }
      return onPressInner(
        closeModal,
        navigation,
        sanitizeUrl(href),
        navigationAction,
        openLink,
        e
      );
    },
    [
      onBeforePress,
      onPress,
      closeModal,
      openModal,
      navigation,
      href,
      text,
      disableMismatchWarning,
      navigationAction,
      openLink,
    ]
  );
  const hrefAttrs = useMemo(() => {
    // const isExternal = isExternalUrl(href);
    const isExternal = false;
    if (isExternal) {
      return {
        target: "_blank",
        // rel: 'noopener noreferrer',
      };
    }
    return {};
  }, [href]);

  return (
    <Text
      testID={testID}
      // type={type}
      style={style}
      numberOfLines={numberOfLines}
      lineHeight={lineHeight}
      dataSet={dataSet}
      title={title}
      // hrefAttrs={hrefAttrs}
      {...props}
      {...orgProps}
    >
      {text}
    </Text>
  );
});

// NOTE
// we can't use the onPress given by useLinkProps because it will
// match most paths to the HomeTab routes while we actually want to
// preserve the tab the app is currently in
//
// we also have some additional behaviors - closing the current modal,
// converting bsky urls, and opening http/s links in the system browser
//
// this method copies from the onPress implementation but adds our
// needed customizations
// -prf
function onPressInner(
  closeModal = () => {},
  navigation: DebouncedNavigationProp,
  href: string,
  navigationAction: "push" | "replace" | "navigate" = "push",
  openLink: (href: string) => void,
  e?: Event
) {
  let shouldHandle = false;
  const isLeftClick =
    // @ts-ignore Web only -prf
    Platform.OS === "web" && (e.button == null || e.button === 0);
  // @ts-ignore Web only -prf
  const isMiddleClick = Platform.OS === "web" && e.button === 1;
  const isMetaKey =
    // @ts-ignore Web only -prf
    Platform.OS === "web" && (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
  const newTab = isMetaKey || isMiddleClick;

  if (Platform.OS !== "web" || !e) {
    shouldHandle = e ? !e.defaultPrevented : true;
  } else if (
    !e.defaultPrevented && // onPress prevented default
    (isLeftClick || isMiddleClick) && // ignore everything but left and middle clicks
    // @ts-ignore Web only -prf
    [undefined, null, "", "self"].includes(e.currentTarget?.target) // let browser handle "target=_blank" etc.
  ) {
    e.preventDefault();
    shouldHandle = true;
  }

  if (shouldHandle) {
    href = convertBskyAppUrlIfNeeded(href);
    if (
      newTab ||
      href.startsWith("http") ||
      href.startsWith("mailto") ||
      EXEMPT_PATHS.some((path) => href.startsWith(path))
    ) {
      openLink(href);
    } else {
      closeModal(); // close any active modals

      const [routeName, params] = router.matchPath(href);
      if (navigationAction === "push") {
        // @ts-ignore we're not able to type check on this one -prf
        navigation.dispatch(StackActions.push(routeName, params));
      } else if (navigationAction === "replace") {
        // @ts-ignore we're not able to type check on this one -prf
        navigation.dispatch(StackActions.replace(routeName, params));
      } else if (navigationAction === "navigate") {
        const state = navigation.getState();
        // @ts-ignore we're not able to type check on this one -prf
        navigation.navigate(routeName, params);
      } else {
        throw Error("Unsupported navigator action.");
      }
    }
  }
}

function isModifiedEvent(e: React.MouseEvent): boolean {
  const eventTarget = e.currentTarget as HTMLAnchorElement;
  const target = eventTarget.getAttribute("target");

  return (
    (target && target !== "_self") ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    (e.nativeEvent && e.nativeEvent.which === 2)
  );
}
