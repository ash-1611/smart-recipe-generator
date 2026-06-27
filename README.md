# Smart Ingredient Recipe Generator

A single-screen React Native application that generates easy-to-follow recipes using ingredients that the user already has. Enter a few ingredients, tap **Generate Recipe**, and receive a structured recipe powered by Google's Gemini AI model.

This project was built as part of a **Junior App Developer take-home assignment** to demonstrate mobile app development, API integration, error handling, and clean UI implementation using React Native and Expo.

---

## Features

* Enter 3–4 ingredients and generate an AI-powered recipe
* Displays:

  * Recipe title
  * Ingredient list
  * Step-by-step cooking instructions
* Loading state while generating recipes
* Error handling for API failures
* Empty state before the first recipe is generated
* Optional recipe image fetched from Pexels API
* Automatic fallback to a local placeholder image if no image is available

---

## Tech Stack

* **React Native** (Expo SDK 54)
* **Expo Router** — File-based navigation
* **TypeScript**
* **Google Gemini API** — Recipe generation (`gemini-2.5-flash`)
* **Pexels API** — Optional recipe image search

---

## Prerequisites

Before running the project, make sure you have:

* **Node.js** version 18 or later
* **npm**, **yarn**, or **pnpm**
* **Expo Go** installed on your mobile device

Or use:

* iOS Simulator (macOS + Xcode)
* Android Emulator (Android Studio)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/smart-recipe-generator.git
cd smart-recipe-generator
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Configure environment variables

Create a `.env` file in the root directory (you can copy the example file):

```bash
cp .env.example .env
```

Then add your API keys:

```env
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
EXPO_PUBLIC_PEXELS_API_KEY=your_pexels_api_key_here
```

| Variable                   | Required | Description                                               |
| -------------------------- | -------- | --------------------------------------------------------- |
| EXPO_PUBLIC_GEMINI_API_KEY | Yes      | API key used for generating recipes through Google Gemini |
| EXPO_PUBLIC_PEXELS_API_KEY | No       | API key used for fetching recipe images from Pexels       |

### Getting API Keys

#### Google Gemini API

1. Visit: https://aistudio.google.com/apikey
2. Create a new API key
3. Copy the generated key into your `.env` file

#### Pexels API (Optional)

1. Visit: https://www.pexels.com/api/
2. Create an account
3. Generate an API key
4. Add the key to your `.env` file

> **Note:** Environment variables prefixed with `EXPO_PUBLIC_` are bundled into the client application. Never commit your `.env` file to GitHub.

---

### 4. Start the application

```bash
npx expo start
```

Then choose one of the following:

* Press `i` to open the iOS Simulator
* Press `a` to open the Android Emulator
* Scan the QR code using Expo Go on your mobile device

---

## Available Scripts

```bash
npm run android
npm run ios
npm run web
npm run lint
```

---

## Usage

1. Launch the application.
2. Enter 3–4 ingredients separated by commas.

Example:

```text
chicken, broccoli, soy sauce, rice
```

3. Tap **Generate Recipe**.
4. Wait for the AI to generate a recipe.
5. View:

   * Recipe title
   * Ingredients list
   * Step-by-step instructions
   * Recipe image (if available)

---

## Project Structure

```text
smart-recipe-generator/
├── app/
│   ├── _layout.tsx              # Root layout (Expo Router)
│   └── index.tsx                # Main application screen
│
├── components/
│   ├── EmptyState.tsx           # Initial empty state UI
│   ├── Header.tsx               # Application header
│   ├── IngredientInput.tsx      # Ingredient input and action button
│   └── RecipeCard.tsx           # Recipe display component
│
├── services/
│   ├── gemini.ts                # Google Gemini API integration
│   └── image.ts                 # Pexels image fetching service
│
├── types/
│   └── recipe.ts                # Recipe TypeScript interfaces
│
└── constants/
    └── colors.ts                # Shared color constants
```

---

## Application Flow

1. The user enters ingredients.
2. Input validation ensures 3–4 comma-separated ingredients are entered.
3. The application calls the Gemini API service.
4. Gemini generates a structured recipe response.
5. The response is parsed into:

   * Title
   * Ingredients
   * Instructions
6. Optionally, a matching image is fetched from Pexels.
7. The recipe is displayed in the UI.

---

## Error Handling

The application handles several edge cases:

### Empty Input

If no ingredients are entered, the user receives an alert requesting input.

### Invalid Input

If fewer than 3 or more than 4 ingredients are entered, the generate button stays disabled and an alert is shown.

### API Errors

If the Gemini API request fails, an error message is displayed.

### Image Fetch Failures

If no image is found or the image request fails, a local placeholder image is used.

### Loading State

A loading indicator is displayed while the recipe is being generated.

---

## Troubleshooting

| Issue                             | Solution                                                              |
| --------------------------------- | --------------------------------------------------------------------- |
| Failed to generate recipe         | Verify your Gemini API key and restart Expo using `npx expo start -c` |
| Environment variables not loading | Restart the Expo development server                                   |
| Application won't start           | Run `npm install` and clear the cache                                 |
| No recipe image available         | Pexels API key is optional; the application will use a fallback image |

---

## Future Improvements

Possible enhancements include:

* Recipe history
* Favorites/bookmarks
* Dietary preference filters
* Voice input
* Multiple recipe suggestions
* Nutritional information
* Dark mode support

---

## Author

Developed as part of a **Junior App Developer Take-home Assignment** using React Native, Expo, TypeScript, and Google Gemini AI.
