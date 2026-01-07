/**
 * App root — sets up routing for the Recipe App.
 */
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RecipeListPage from "./pages/RecipeListPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>
          <Link to="/">Recipe App</Link>
        </h1>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<RecipeListPage />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
