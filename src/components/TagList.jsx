/**
 * Presentational TagList component.
 * Renders a list of tag strings or null when none provided.
 */
import React from "react";

function TagList({ tags }) {
  if (!Array.isArray(tags) || tags.length === 0) return null;

  return (
    <ul className="tag-list">
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default TagList;
