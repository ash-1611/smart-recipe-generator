export function parseIngredients(input: string): string[] {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function isValidIngredientCount(input: string): boolean {
  const count = parseIngredients(input).length;
  return count >= 3 && count <= 4;
}
