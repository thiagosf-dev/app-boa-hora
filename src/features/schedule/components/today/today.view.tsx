import { APP_CONFIG } from "@/shared/config/app";
import { StyleSheet, Text, View } from "react-native";
import { DoseCardView } from "../dose-card/dose-card.view";

export const TodayView = () => {
  const { applicationName } = APP_CONFIG;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{applicationName}</Text>

      <DoseCardView time="08:00" medicationCount={2} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
    backgroundColor: "#F5F5F5",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
});
