import { COLORS } from "@/constants/colors";
import { isValidIngredientCount, parseIngredients } from "@/utils/ingredients";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const MAX_LENGTH = 100;
const EXAMPLE_INGREDIENTS = [
  "chicken, rice, broccoli, soy sauce",
  "eggs, spinach, cheese, tomato",
  "pasta, garlic, olive oil, parmesan",
];

interface Props {
  onGenerate: (ingredients: string) => void;
  loading: boolean;
}

function countIngredients(value: string) {
  return parseIngredients(value).length;
}

export default function IngredientInput({ onGenerate, loading }: Props) {
  const [ingredients, setIngredients] = useState("");
  const [focused, setFocused] = useState(false);

  const ingredientCount = useMemo(
    () => countIngredients(ingredients),
    [ingredients]
  );

  const isValidCount = isValidIngredientCount(ingredients);
  const isDisabled = loading || !ingredients.trim() || !isValidCount;

  const handleGenerate = () => {
    if (isDisabled) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onGenerate(ingredients);
  };

  const handleExamplePress = (example: string) => {
    if (loading) return;
    Haptics.selectionAsync();
    setIngredients(example);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="restaurant" size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Your Ingredients</Text>
      </View>

      <Text style={styles.subtitle}>
        Enter 3–4 ingredients separated by commas
      </Text>

      <TextInput
        style={[
          styles.input,
          focused && styles.inputFocused,
          loading && styles.inputDisabled,
        ]}
        placeholder="e.g. chicken, broccoli, soy sauce, rice"
        placeholderTextColor={COLORS.textLight}
        multiline
        maxLength={MAX_LENGTH}
        editable={!loading}
        value={ingredients}
        onChangeText={setIngredients}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        returnKeyType="done"
        accessibilityLabel="Ingredients input"
        accessibilityHint="Enter 3 to 4 ingredients separated by commas"
      />

      <View style={styles.metaRow}>
        <Text
          style={[
            styles.countHint,
            ingredients.length > 0 && !isValidCount && styles.countHintWarning,
            isValidCount && styles.countHintValid,
          ]}
        >
          {ingredientCount > 0
            ? `${ingredientCount} ingredient${ingredientCount === 1 ? "" : "s"}`
            : "3–4 ingredients recommended"}
        </Text>
        <Text style={styles.counter}>
          {ingredients.length}/{MAX_LENGTH}
        </Text>
      </View>

      <Text style={styles.examplesLabel}>Try an example</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.examplesRow}
      >
        {EXAMPLE_INGREDIENTS.map((example) => (
          <Pressable
            key={example}
            style={({ pressed }) => [
              styles.exampleChip,
              pressed && styles.exampleChipPressed,
              loading && styles.exampleChipDisabled,
            ]}
            onPress={() => handleExamplePress(example)}
            disabled={loading}
            accessibilityRole="button"
            accessibilityLabel={`Use example: ${example}`}
          >
            <Text style={styles.exampleChipText} numberOfLines={1}>
              {example}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isDisabled && styles.buttonDisabled,
          pressed && !isDisabled && styles.buttonPressed,
        ]}
        onPress={handleGenerate}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel="Generate recipe"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} size="small" />
        ) : (
          <Ionicons name="sparkles" size={18} color={COLORS.white} />
        )}
        <Text style={styles.buttonText}>
          {loading ? "Generating recipe…" : "Generate Recipe"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    marginTop: -28,
    borderRadius: 30,
    padding: 22,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 10,
    marginBottom: 16,
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  input: {
    minHeight: 100,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 18,
    fontSize: 16,
    color: COLORS.text,
    textAlignVertical: "top",
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  inputDisabled: {
    opacity: 0.7,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  countHint: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  countHintWarning: {
    color: COLORS.warning,
    fontWeight: "600",
  },
  countHintValid: {
    color: COLORS.success,
    fontWeight: "600",
  },
  counter: {
    color: COLORS.textLight,
    fontSize: 13,
  },
  examplesLabel: {
    marginTop: 18,
    marginBottom: 10,
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  examplesRow: {
    gap: 8,
    paddingRight: 4,
  },
  exampleChip: {
    maxWidth: 220,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  exampleChipPressed: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  exampleChipDisabled: {
    opacity: 0.5,
  },
  exampleChipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  button: {
    marginTop: 22,
    height: 52,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  buttonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "700",
  },
});
