import { View } from "react-native";

import { atoms as a } from "#/shared/lib/atoms";
import { Outlet as PortalOutlet } from "#/shared/ui/portal";

import { RoutesContainer, FlatNavigator } from "./navigation";
import { ModalsContainer } from "./providers/modals";

export const Shell: React.FC = function ShellImpl() {
  return (
    <View style={[a.util_screen_outer]}>
      <RoutesContainer>
        <FlatNavigator />
        <ModalsContainer />
        <PortalOutlet />
      </RoutesContainer>
    </View>
  );
};
