/**
 * Presentational RecipeCard component.
 * Displays basic recipe info and tags; no state or data logic.
 */
import React from "react";
import { Link } from "react-router-dom";
import TagList from "./TagList";

function RecipeCard({ recipe }) {
  if (!recipe) return null;

  return (
    <article className="recipe-card">
      <Link to={`/recipes/${recipe.id}`}>
        <h2 className="recipe-card__title">{recipe.title}</h2>

        <div className="recipe-card__meta">
          <span>{recipe.timeMinutes} min</span>
          <span> · </span>
          <span>
            {recipe.servings} serving{recipe.servings !== 1 ? "s" : ""}
          </span>
        </div>

        <p className="recipe-card__desc">{recipe.description}</p>

        <TagList tags={recipe.tags} />
      </Link>
    </article>
  );
}

export default RecipeCard;
