/**
 * RecipeDetailPage
 * Shows full details for a single recipe identified by URL param `id`.
 */
import React from "react";
import { useParams, Link } from "react-router-dom";
import { RECIPES } from "../data/recipes";
import TagList from "../components/TagList";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const recipe = RECIPES.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="page">
        <p>Recipe not found</p>
        <Link to="/">Back to recipes</Link>
      </div>
    );
  }

  return (
    <div className="page detail">
      <Link to="/">Back to recipes</Link>

      <h1>{recipe.title}</h1>

      <div className="detail__meta">
        <span>{recipe.timeMinutes} min</span>
        <span> · </span>
        <span>
          {recipe.servings} serving{recipe.servings !== 1 ? "s" : ""}
        </span>
      </div>

      <p>{recipe.description}</p>

      <TagList tags={recipe.tags} />

      <section className="detail__section">
        <h2>Ingredients</h2>
        <ul>
          {Array.isArray(recipe.ingredients)
            ? recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)
            : null}
        </ul>
      </section>

      <section className="detail__section">
        <h2>Steps</h2>
        <ol>
          {Array.isArray(recipe.steps)
            ? recipe.steps.map((s, i) => <li key={i}>{s}</li>)
            : null}
        </ol>
      </section>
    </div>
  );
}
