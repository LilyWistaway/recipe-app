# Recipe App

## Overview

This project is a simple **React recipe application** built using **Vite**.  
It displays a collection of recipes, allows users to view detailed information for each recipe, and includes a search feature to filter recipes.

The app was developed using **GitHub Copilot** and Visual Studio Code, with AI used to generate components, mock data, utilities, and documentation in a structured and modular way.

---

## Features

- Recipe list displayed in a card layout
- Detailed view for individual recipes
- Client-side routing between pages
- Live search functionality
- Uses mock sample data (no backend or external APIs)

---

## Routes

- `/`  
  Displays all recipes in card format

- `/recipes/:id`  
  Displays detailed information for a selected recipe

---

## Data Model

All recipe data is stored locally in: src/data/recipes.js

Each recipe follows this schema:

```js
{
  id: string,
  title: string,
  description: string,
  timeMinutes: number,
  servings: number,
  tags: string[],
  ingredients: string[],
  steps: string[]
}

---

## Project Structure
The application is organized into modular folders to support maintainability and AI-assisted development:

src/
data/
recipes.js
pages/
RecipeListPage.jsx
RecipeDetailPage.jsx
components/
RecipeCard.jsx
SearchBar.jsx
TagList.jsx
utils/
filterRecipes.js
App.jsx
main.jsx


---

## Architecture Decisions
- Pages manage state and data flow
- Components are presentational and receive data via props
- Filtering logic is isolated in `filterRecipes.js`
- No backend, authentication, or external APIs
- No additional state management libraries
- Components are kept small and focused

---

## Search Functionality
- Search is case-insensitive
- Matches recipe title, description, and tags
- Results update live as the user types
- Displays a “No recipes found” message when applicable

---

## AI Usage & Automated Documentation
GitHub Copilot was used to assist with:
- Generating mock recipe data
- Creating React components and pages
- Implementing routing and search logic
- Writing utility functions
- Generating JSDoc-style documentation comments
- Drafting sections of this README

Documentation was created alongside the code using AI-assisted generation.

---
```

## AI Usage & Automated Documentation

This project was developed using **GitHub Copilot** within **Visual Studio Code**.

AI assistance was used to:

- Generate mock recipe data
- Scaffold React components and pages
- Create utility functions (search filtering)
- Implement routing structure
- Draft JSDoc comments and documentation
- Assist with README creation and formatting

The use of AI tools helped accelerate development while maintaining a clean, modular architecture.
