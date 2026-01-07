/**
 * RecipeListPage
 * Shows searchable list of recipes.
 */
import React, { useState } from "react";
import { RECIPES } from "../data/recipes";
import { filterRecipes } from "../utils/filterRecipes";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";

export default function RecipeListPage() {
  const [query, setQuery] = useState("");

  const visibleRecipes = filterRecipes(RECIPES, query);

  return (
    <div className="page">
      <header className="page__header">
        <h1>Recipes</h1>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      {visibleRecipes.length === 0 ? (
        <div className="empty-state">No recipes found</div>
      ) : (
        <section className="recipe-grid">
          {visibleRecipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </section>
      )}
    </div>
  );
}
