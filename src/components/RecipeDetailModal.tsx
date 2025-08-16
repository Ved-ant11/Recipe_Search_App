import React from "react";

interface Props {
  recipe: {
    title: string;
    image: string;
    sourceUrl: string;
  } | null;
  onClose: () => void;
}

export const RecipeDetailModal: React.FC<Props> = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
        >
          ×
        </button>
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-64 object-cover rounded mb-4"
        />
        <h2 className="text-xl font-bold mb-2">{recipe.title}</h2>
        <a
          href={recipe.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          View Full Recipe
        </a>
      </div>
    </div>
  );
};
