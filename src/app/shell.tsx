import { atoms as a } from "#/shared/lib/atoms";
import { View } from "react-native";

import { RoutesContainer, FlatNavigator } from "./navigation";
import { ModalsContainer } from "./providers/modals";
import { Outlet as PortalOutlet } from "#/shared/ui/portal";

function ShellInner() {
  return (
    <>
      <FlatNavigator />
      <ModalsContainer />
      <PortalOutlet />
    </>
  );
}

export const Shell: React.FC = function ShellImpl() {
  return (
    <View style={[a.util_screen_outer]}>
      <RoutesContainer>
        <ShellInner />
      </RoutesContainer>
    </View>
  );
};
