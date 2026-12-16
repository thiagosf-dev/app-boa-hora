import { StyleSheet, Text, View } from "react-native";
import { formatMedicationCount } from "./dose-card.model";
import type { DoseCardProps } from "./dose-card.types";

export const DoseCardView = ({ time, medicationCount }: DoseCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.time}>{time}</Text>

        <Text style={styles.count}>
          {formatMedicationCount(medicationCount)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  time: {
    fontSize: 18,
    fontWeight: "700",
  },
  count: {
    fontSize: 14,
    color: "#666666",
  },
});
