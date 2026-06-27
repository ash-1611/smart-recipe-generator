import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";
import IngredientInput from "@/components/IngredientInput";
import LoadingState from "@/components/LoadingState";
import RecipeCard from "@/components/RecipeCard";
import { COLORS } from "@/constants/colors";
import { generateRecipe } from "@/services/gemini";
import { getRecipeImage } from "@/services/image";
import { Recipe } from "@/types/recipe";
import { isValidIngredientCount } from "@/utils/ingredients";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";

function getErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Could not generate a recipe. Check your internet and API key, then try again.";
  }

  switch (error.message) {
    case "Missing API key":
      return "Add EXPO_PUBLIC_GEMINI_API_KEY to your .env file.";
    case "Invalid ingredients":
      return "Please enter 3–4 ingredients separated by commas.";
    case "Request timed out":
      return "The request took too long. Please try again.";
    case "Invalid JSON from AI":
      return "The AI returned an unreadable response. Please try again.";
    case "Empty response from AI":
    case "Invalid recipe from AI":
      return "The AI returned an incomplete recipe. Please try again.";
    default:
      return "Could not generate a recipe. Check your internet and API key, then try again.";
  }
}

function canRetry(error: unknown): boolean {
  if (!(error instanceof Error)) return true;

  return !["Missing API key", "Invalid ingredients"].includes(error.message);
}

export default function HomeScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateRecipe = async (ingredients: string) => {
    const trimmed = ingredients.trim();

    if (!trimmed) {
      Alert.alert("Missing ingredients", "Please enter your ingredients first.");
      return;
    }

    if (!isValidIngredientCount(trimmed)) {
      Alert.alert(
        "Invalid ingredients",
        "Please enter 3–4 ingredients separated by commas."
      );
      return;
    }

    Keyboard.dismiss();

    try {
      setLoading(true);

      // 1. Get recipe from Gemini
      const result = await generateRecipe(trimmed);

      // 2. Try to fetch a matching image (optional)
      const image = await getRecipeImage(result.ingredients.join(" "));

      // 3. Save recipe and show it on screen
      setRecipe({ ...result, image: image ?? undefined });

      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      const message = getErrorMessage(error);

      if (canRetry(error)) {
        Alert.alert("Error", message, [
          { text: "Cancel", style: "cancel" },
          { text: "Retry", onPress: () => handleGenerateRecipe(trimmed) },
        ]);
      } else {
        Alert.alert("Error", message);
      }
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading && !recipe) {
      return <LoadingState />;
    }

    if (recipe) {
      return <RecipeCard recipe={recipe} loading={loading} />;
    }

    return <EmptyState />;
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar style="dark" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ScrollView
          ref={scrollRef}
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Header />
          <IngredientInput onGenerate={handleGenerateRecipe} loading={loading} />
          {renderContent()}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 32,
  },
});
