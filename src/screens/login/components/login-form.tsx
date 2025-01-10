import { Text, View } from "react-native";

import { useModel } from "#/shared/lib/composer";
import { authService } from "#/shared/services/auth";
import { Button, ButtonText } from "#/shared/ui/forms/button";

export function LoginForm() {
  const { actions } = useModel({
    login: authService.inputs.login,
  });

  return (
    <View>
      <Text>
        <Button
          size="large"
          variant="solid"
          color="primary"
          label="Login"
          onPress={() => {
            actions.login("vk");
          }}
        >
          <ButtonText>Войти с VK ID</ButtonText>
        </Button>
      </Text>
    </View>
  );
}
