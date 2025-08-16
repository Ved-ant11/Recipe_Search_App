import React from "react";
import { useAppSelector } from "../app/hooks";
import { RecipeCard } from "./RecipeCard";

export const RecipeList: React.FC = () => {
  const { recipes, loading, error } = useAppSelector((state) => state.recipes);

  if (loading) return <p>Loading recipes...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!recipes.length) return <p>No recipes found. Try searching above.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};
