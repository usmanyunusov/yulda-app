import { authService } from "#/shared/services/auth";
import { Button } from "#/shared/ui/forms/button";
import { ButtonText } from "#/shared/ui/forms/toggle-button";
import { useUnit } from "effector-react";
import { Text, View } from "react-native";

export function LoginForm() {
  const model = useUnit({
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
            model.login("vk");
          }}
        >
          <ButtonText>Войти с VK ID</ButtonText>
        </Button>
      </Text>
    </View>
  );
}
