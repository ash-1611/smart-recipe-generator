import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "@/constants/colors";

export default function Header() {
  return (
    <LinearGradient
      colors={[COLORS.headerBg, "#F3EDE3"]}
      style={styles.container}
    >
      <SafeAreaView edges={["top"]}>
        <View style={styles.topRow}>
          <View style={styles.logoContainer}>
            <Ionicons name="restaurant" size={24} color={COLORS.primary} />
          </View>
          <View style={styles.aiBadge}>
            <Ionicons name="sparkles" size={14} color={COLORS.primary} />
            <Text style={styles.aiBadgeText}>AI Powered</Text>
          </View>
        </View>

        <Text style={styles.greeting}>Discover</Text>
        <Text style={styles.title}>Smart Recipes</Text>
        <Text style={styles.subtitle}>
          Generate delicious recipes using ingredients you already have
        </Text>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 56,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  aiBadgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  greeting: {
    marginTop: 32,
    fontSize: 18,
    color: COLORS.textLight,
  },
  title: {
    marginTop: 2,
    fontSize: 36,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 9,
    marginBottom: 4,
    fontSize: 16,
    color: COLORS.textMuted,
    lineHeight: 24,
    width: "92%",
  },
});
