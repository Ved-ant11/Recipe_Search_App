import React from "react";

interface Recipe {
  id: string;
  title: string;
  image: string;
  sourceUrl: string;
}

interface Props {
  recipe: Recipe;
}

export const RecipeCard: React.FC<Props> = ({ recipe }) => {
  return (
    <div className="border rounded shadow p-4 flex flex-col">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h3 className="text-lg font-semibold mb-2">{recipe.title}</h3>
      <a
        href={recipe.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline mt-auto"
      >
        View Recipe
      </a>
    </div>
  );
};
