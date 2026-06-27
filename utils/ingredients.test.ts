import { describe, expect, it } from "vitest";
import { isValidIngredientCount, parseIngredients } from "./ingredients";

describe("parseIngredients", () => {
  it("splits comma-separated ingredients and trims whitespace", () => {
    expect(parseIngredients("chicken, broccoli, soy sauce, rice")).toEqual([
      "chicken",
      "broccoli",
      "soy sauce",
      "rice",
    ]);
  });

  it("ignores empty segments", () => {
    expect(parseIngredients("chicken, , rice, ")).toEqual(["chicken", "rice"]);
  });

  it("returns an empty array for blank input", () => {
    expect(parseIngredients("   ")).toEqual([]);
  });
});

describe("isValidIngredientCount", () => {
  it("returns true for 3 ingredients", () => {
    expect(isValidIngredientCount("chicken, rice, broccoli")).toBe(true);
  });

  it("returns true for 4 ingredients", () => {
    expect(isValidIngredientCount("chicken, rice, broccoli, soy sauce")).toBe(
      true
    );
  });

  it("returns false for fewer than 3 ingredients", () => {
    expect(isValidIngredientCount("chicken, rice")).toBe(false);
  });

  it("returns false for more than 4 ingredients", () => {
    expect(
      isValidIngredientCount("chicken, rice, broccoli, soy sauce, garlic")
    ).toBe(false);
  });
});
