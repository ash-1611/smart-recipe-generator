import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { Recipe } from "@/types/recipe";
import { useState } from "react";
import { COLORS } from "@/constants/colors";

interface Props {
  recipe: Recipe;
  loading?: boolean;
}

export default function RecipeCard({ recipe, loading = false }: Props) {
  const [imageError, setImageError] = useState(false);

  const ingredients = recipe.ingredients ?? [];
  const instructions = recipe.instructions ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Generated Recipe</Text>

      <View style={[styles.card, loading && styles.cardLoading]}>
        <View style={styles.imageContainer}>
          <Image
            source={
              recipe.image && !imageError
                ? { uri: recipe.image }
                : require("../assets/images/Food.jpg")
            }
            style={styles.image}
            onError={() => setImageError(true)}
          />
          {loading && (
            <View style={styles.imageOverlay}>
              <Text style={styles.imageOverlayText}>Updating…</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{recipe.title || "Untitled Recipe"}</Text>

        {(recipe.difficulty || recipe.time || recipe.calories) && (
          <View style={styles.row}>
            {recipe.difficulty ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{recipe.difficulty}</Text>
              </View>
            ) : null}

            {recipe.time ? (
              <View style={styles.info}>
                <Ionicons name="time-outline" size={16} color={COLORS.textMuted} />
                <Text style={styles.infoText}>{recipe.time}</Text>
              </View>
            ) : null}

            {recipe.calories ? (
              <View style={styles.info}>
                <Ionicons name="flame" size={16} color={COLORS.primary} />
                <Text style={styles.infoText}>{recipe.calories}</Text>
              </View>
            ) : null}
          </View>
        )}

        {recipe.description ? (
          <Text style={styles.description}>{recipe.description}</Text>
        ) : null}

        <Text style={styles.heading}>Ingredients</Text>
        {ingredients.length > 0 ? (
          ingredients.map((item, index) => (
            <View key={`${item}-${index}`} style={styles.ingredient}>
              <View style={styles.dot} />
              <Text style={styles.listItem}>{item}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No ingredients listed.</Text>
        )}

        <Text style={styles.heading}>Instructions</Text>
        {instructions.length > 0 ? (
          instructions.map((step, index) => (
            <View key={`step-${index}`} style={styles.step}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No instructions provided.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  cardLoading: {
    opacity: 0.85,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 210,
    borderRadius: 24,
    resizeMode: "cover",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  imageOverlayText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "600",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 18,
    lineHeight: 32,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    flexWrap: "wrap",
    gap: 8,
  },
  badge: {
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: {
    color: COLORS.success,
    fontWeight: "600",
    fontSize: 14,
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  infoText: {
    marginLeft: 6,
    color: COLORS.textMuted,
    fontSize: 15,
  },
  description: {
    marginTop: 16,
    fontSize: 15,
    color: COLORS.textMuted,
    lineHeight: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 28,
    marginBottom: 14,
  },
  ingredient: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 12,
  },
  listItem: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  step: {
    flexDirection: "row",
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginBottom: 10,
    alignItems: "flex-start",
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 1,
  },
  circleText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13,
  },
  stepText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textLight,
    fontStyle: "italic",
  },
});
