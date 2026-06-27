export async function getRecipeImage(recipeTitle: string) {
  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(recipeTitle)}&per_page=1`,
      {
        headers: {
          Authorization: process.env.EXPO_PUBLIC_PEXELS_API_KEY!,
        },
      }
    );

    const data = await response.json();

    return data.photos?.[0]?.src?.large || null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
