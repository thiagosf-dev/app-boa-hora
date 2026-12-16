import { APP_CONFIG } from "@/shared/config/app";
import { Text, View } from "react-native";

export default function HomeScreen() {
  const { applicationName } = APP_CONFIG;

  return (
    <View>
      <Text>{applicationName}</Text>
    </View>
  );
}
